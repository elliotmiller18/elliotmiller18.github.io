const tabs = [...document.querySelectorAll('.replay-tabs button')];
const chess = document.getElementById('chess-embed');

// Keep the iframe mounted so switching tabs preserves the game position.
window.addEventListener('message', ({ origin, source, data }) => {
    if (origin !== 'https://www.chess.com' || source !== chess.contentWindow || String(data?.id) !== '14615259') return;
    const height = Number(data.frameHeight);
    if (!Number.isFinite(height) || height <= 0) return;
    // Keep the responsive CSS in control unless the live embed needs a different height.
    chess.style.removeProperty('height');
    if (chess.offsetHeight !== height + 37) chess.style.height = (height + 37) + 'px';
});

function selectTab(selected) {
    for (const tab of tabs) {
        const active = tab === selected;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        document.getElementById(tab.getAttribute('aria-controls')).inert = !active;
    }
}

for (const tab of tabs) {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
        const target = {
            Home: tabs[0], End: tabs[1],
            ArrowRight: tabs[1 - tabs.indexOf(tab)], ArrowLeft: tabs[1 - tabs.indexOf(tab)]
        }[event.key];
        if (!target) return;
        event.preventDefault();
        selectTab(target);
        target.focus();
    });
}

const panel = document.getElementById('poker-panel');
const picker = panel.querySelector('.hand-picker');
const thoughts = panel.querySelector('#hand-thoughts');
const slider = panel.querySelector('#step');
const back = panel.querySelector('#back');
const next = panel.querySelector('#next');
const suits = { s: '♠', c: '♣', h: '♥', d: '♦' };
const suitNames = { s: 'spades', c: 'clubs', h: 'hearts', d: 'diamonds' };
const cardName = ([rank, suit]) => (rank === 'T' ? '10' : rank) + ' of ' + suitNames[suit];
const bb = amount => Number(amount.toFixed(1)) + ' BB';

function cardHTML(card) {
    if (!card) return '<span class="playing-card empty" aria-hidden="true"></span>';
    const [rank, suit] = card;
    return `<span class="playing-card ${suit}" role="img" aria-label="${cardName(card)}">
        <b>${rank === 'T' ? '10' : rank}</b><span>${suits[suit]}</span>
    </span>`;
}

// Rebuild from the deal on each seek. A raise is a total for this street,
// while a call or bet is the amount moved from a player's stack.
function snapshot(hand, step) {
    const players = {};
    for (const [position, stack] of Object.entries(hand.stacks)) {
        players[position] = { stack, bet: 0, folded: false };
    }
    const label = position => position === hand.hero ? 'Hero' : position;
    const state = { players, street: 'Preflop', board: [], pot: 0, history: [] };
    let actions = [];
    state.history.push({ street: state.street, cards: hand.cards, actions });
    for (const event of hand.actions.slice(0, step)) {
        if (typeof event === 'string') {
            for (const player of Object.values(players)) player.bet = 0;
            state.street = event[0].toUpperCase() + event.slice(1);
            const cards = hand.board.slice(state.board.length, { flop: 3, turn: 4, river: 5 }[event]);
            state.board.push(...cards);
            actions = [];
            state.history.push({ street: state.street, cards, actions });
            continue;
        }
        const [position, verb, amount = 0] = event;
        const player = players[position];
        const added = verb === 'raises to' ? amount - player.bet : amount;
        player.stack -= added;
        player.bet += added;
        player.folded = verb === 'folds';
        state.pot += added;
        if (player.folded && state.street === 'Preflop') continue;
        const allIn = amount && player.stack < 0.01 ? ' (all-in)' : '';
        actions.push(label(position) + ' ' + verb + (amount ? ' ' + bb(amount) : '') + allIn);
    }

    // Return uncalled chips after a fold or a short all-in call.
    if (step >= hand.actions.length) {
        const hero = players[hand.hero];
        const bets = Object.values(players).map(p => p.bet).sort((a, b) => b - a);
        const returned = bets[0] - bets[1];
        state.pot -= returned;
        hero.stack += returned;
        hero.bet -= returned;
        if (returned) actions.push(bb(returned) + ' returned to Hero');
    }

    state.done = step > hand.actions.length;
    if (state.done) {
        const hero = players[hand.hero];
        hero.stack += hand.payout;
        const net = hero.stack - hand.stacks[hand.hero];
        state.street = Object.keys(hand.showdown).length ? 'Showdown' : 'Result';
        const result = Object.entries(hand.showdown).map(([seat, cards]) =>
            seat + ' shows ' + cards.map(cardHTML).join(' ')
        );
        result.push('Hero wins ' + bb(hand.payout) + ' (+' + bb(net) + ')');
        state.history.push({ street: state.street, cards: [], actions: result });
        state.next = hand.hero;
    } else if (Array.isArray(hand.actions[step])) {
        state.next = hand.actions[step][0];
    }
    return state;
}

// Clockwise from the bottom center, with Hero always nearest the viewer.
const places = {
    2: ['south', 'north'],
    3: ['south', 'nw', 'ne'],
    4: ['south', 'nw', 'north', 'ne'],
    5: ['south', 'sw', 'nw', 'ne', 'se'],
    6: ['south', 'sw', 'nw', 'north', 'ne', 'se']
};

function seatHTML(hand, state, position, place) {
    const player = state.players[position];
    const hero = position === hand.hero;
    const cards = hero ? hand.cards : state.done && hand.showdown[position];
    const name = hero ? 'Hero · ' + position : position;
    const classes = ['seat', place];
    if (hero) classes.push('hero');
    if (player.folded) classes.push('folded');
    if (position === state.next) classes.push('active');
    const pocket = cards ? cards.map(cardHTML).join('') :
        '<span class="card-back"></span><span class="card-back"></span>';
    return `<div class="${classes.join(' ')}">
        <div class="pocket">${player.folded ? '' : pocket}</div>
        <div class="stack">
            <strong>${name}</strong>
            <span>${player.folded ? 'folded' : bb(player.stack)}</span>
        </div>
        ${player.bet && !player.folded && !state.done ? `<span class="bet">${bb(player.bet)}</span>` : ''}
    </div>`;
}

// Skip directly past routine preflop folds without losing the seat changes.
const timelines = nlhHands.map(hand => {
    const flop = hand.actions.indexOf('flop');
    return Array.from({ length: hand.actions.length + 2 }, (_, step) => step)
        .filter(step => step >= flop || hand.actions[step][1] !== 'folds');
});

let currentHand;
let currentStep;

function setStepButton(button, text, label, arrow) {
    button.textContent = text;
    button.setAttribute('aria-label', label);
    button.title = label + ' (' + arrow + ' arrow)';
}

function render(step) {
    const hand = nlhHands[currentHand];
    const timeline = timelines[currentHand];
    const last = timeline.length - 1;
    currentStep = Math.min(last, Math.max(0, step));
    const state = snapshot(hand, timeline[currentStep]);
    const positions = Object.keys(hand.stacks);
    const start = positions.indexOf(hand.hero);
    panel.querySelector('#seats').innerHTML = places[positions.length].map((place, index) =>
        seatHTML(hand, state, positions[(start + index) % positions.length], place)
    ).join('');
    panel.querySelector('#board').innerHTML = Array.from({ length: 5 }, (_, i) => cardHTML(state.board[i])).join('');
    const rake = state.done ? ' · Rake ' + bb(state.pot - hand.payout) : '';
    panel.querySelector('#pot').textContent = 'Pot ' + bb(state.pot) + rake;
    panel.querySelector('#street').textContent = state.street;
    panel.querySelector('#hand-history').innerHTML = state.history.map(({ street, cards, actions }) => {
        const deal = cards.map(cardHTML).join(' ');
        return `<dt>${street}</dt><dd>${[deal, ...actions].filter(Boolean).join(' · ')}</dd>`;
    }).join('');
    panel.querySelector('#step-count').textContent = currentStep + ' / ' + last;
    slider.max = last;
    slider.value = currentStep;
    slider.setAttribute('aria-valuetext', `Step ${currentStep} of ${last}, ${state.street}`);
    const atStart = currentStep === 0;
    panel.querySelector('#first').disabled = atStart;
    panel.querySelector('#last').disabled = state.done;
    setStepButton(back, atStart ? '← prev hand' : '← back', atStart ? 'Previous hand' : 'Previous step', 'left');
    setStepButton(next, state.done ? 'next hand →' : 'next →', state.done ? 'Next hand' : 'Next step', 'right');
    panel.querySelector('#decision').disabled = timeline[currentStep] === hand.decision;
}

function chooseHand(index) {
    if (index !== currentHand) {
        const hand = nlhHands[index];
        thoughts.open = false;
        thoughts.hidden = !hand.thoughts?.length;
        thoughts.querySelector('summary span').innerHTML = hand.cards.map(cardHTML).join(' ');
        thoughts.querySelector('div').replaceChildren(...(hand.thoughts ?? []).map(text => {
            const paragraph = document.createElement('p');
            paragraph.textContent = text;
            return paragraph;
        }));
    }
    currentHand = index;
    [...picker.children].forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    render(timelines[index].indexOf(nlhHands[index].decision));
}

nlhHands.forEach((hand, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `Hand ${index + 1}, ${hand.cards.map(cardName).join(' and ')}, Hero in ${hand.hero}`);
    button.innerHTML = hand.cards.map(cardHTML).join('');
    button.addEventListener('click', () => chooseHand(index));
    picker.appendChild(button);
});

function moveStep(direction) {
    const step = currentStep + direction;
    if (step < 0 || step >= timelines[currentHand].length) {
        chooseHand((currentHand + direction + nlhHands.length) % nlhHands.length);
    } else {
        render(step);
    }
}

panel.querySelector('#first').onclick = () => render(0);
back.onclick = () => moveStep(-1);
next.onclick = () => moveStep(1);
panel.querySelector('#last').onclick = () => render(Number(slider.max));
panel.querySelector('#decision').onclick = () => chooseHand(currentHand);
slider.oninput = () => render(slider.valueAsNumber);
panel.addEventListener('keydown', event => {
    if (event.target === slider || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    moveStep(event.key === 'ArrowLeft' ? -1 : 1);
});
chooseHand(0);
