// Selected single-pot hands. All amounts are in BB. Raises are street totals.
const nlhHands = [
    {
        hero: "BB",
        cards: ["Jh", "3d"],
        thoughts: [
            "It wouldn’t really make any sense to turn a K into a bluff here, and in my experience, NL10 players are rarely checking Ax back on this flop and almost never checking it back again on the turn.",
            "Consequently, a J is actually a really natural bluffcatcher here, even if it seems scary at first."
        ],
        stacks: {"BTN": 161, "SB": 100.5, "BB": 82.7, "CO": 100},
        board: ["Qc", "Qh", "As", "Td", "Ac"],
        showdown: {"CO": ["8d", "2c"]},
        payout: 8.5,
        decision: 19,
        actions: [
            ["SB", "posts", 0.5], ["BB", "posts", 1], ["CO", "posts", 1], ["CO", "checks"],
            ["BTN", "folds"], ["SB", "calls", 0.5], ["BB", "checks"],
            "flop", ["SB", "checks"], ["BB", "checks"], ["CO", "checks"],
            "turn", ["SB", "checks"], ["BB", "checks"], ["CO", "checks"],
            "river", ["SB", "folds"], ["BB", "checks"], ["CO", "bets", 3], ["BB", "calls", 3],
        ]
    },
    {
        hero: "BB",
        cards: ["Ad", "Th"],
        thoughts: [
            "This river is just about the best one in the deck for my range, and I think we can discount a lot of the villain’s 9x aside from 99, even though a loose NL10 player will often treat 98 as a pure open. I’d expect 98 to go larger on the turn most of the time. We block A9, I’d expect K9 Q9, and 96 to either check this flop or go 2/3+.",
            "We also block T9 and A4, and on the turn I have way more 97 in the BB than they do UTG. Although our opponent can still have some 9x and 4x here, I think we have a massive nut advantage and are good to bluff."
        ],
        stacks: {"BTN": 38, "SB": 39, "BB": 140.4, "UTG": 100, "HJ": 22.6, "CO": 37.7},
        board: ["8s", "2h", "5s", "6c", "7h"],
        showdown: {},
        payout: 57.8,
        decision: 21,
        actions: [
            ["SB", "posts", 0.5], ["BB", "posts", 1], ["UTG", "raises to", 3], ["HJ", "folds"],
            ["CO", "folds"], ["BTN", "calls", 3], ["SB", "calls", 2.5], ["BB", "calls", 2],
            "flop", ["SB", "checks"], ["BB", "checks"], ["UTG", "bets", 3.6], ["BTN", "folds"],
            ["SB", "folds"], ["BB", "calls", 3.6],
            "turn", ["BB", "checks"], ["UTG", "bets", 5.7], ["BB", "raises to", 21], ["UTG", "calls", 15.3],
            "river", ["BB", "bets", 76.5], ["UTG", "folds"],
        ]
    },
    {
        hero: "SB",
        cards: ["Ah", "Ks"],
        thoughts: [
            "This is simply a spot where the villain isn’t telling a story that makes sense. Once we both check to them on the flop, I’d expect them to donk with hands like T9s and KT, or Qx as well as the occasional QJ.",
            "Checking back the queen on the turn discounts some of their Qx, and when the river is a 3 and they bet 1/2 pot, they're only repping a missed draw.",
            "They are almost never stabbing the flop with Jx on the flop, and if you’re trapping the turn with Qx, I’d expect you to go much larger on the river to induce a bluffcatch. Even if this player is exceptionally passive, we only need to be right about 26% of the time after rake."
        ],
        stacks: {"BTN": 124.2, "SB": 99, "BB": 48.1, "HJ": 101.7, "CO": 73.9},
        board: ["3s", "Qc", "Jh", "Qd", "3c"],
        showdown: {"BTN": ["Td", "Kd"]},
        payout: 129.7,
        decision: 21,
        actions: [
            ["SB", "posts", 0.5], ["BB", "posts", 1], ["HJ", "raises to", 3], ["CO", "folds"],
            ["BTN", "calls", 3], ["SB", "raises to", 13.5], ["BB", "folds"], ["HJ", "calls", 10.5],
            ["BTN", "calls", 10.5],
            "flop", ["SB", "checks"], ["HJ", "checks"], ["BTN", "bets", 13.6], ["SB", "calls", 13.6],
            ["HJ", "folds"],
            "turn", ["SB", "checks"], ["BTN", "checks"],
            "river", ["SB", "checks"], ["BTN", "bets", 34.3], ["SB", "calls", 34.3],
        ]
    },
    {
        hero: "UTG",
        cards: ["9s", "7s"],
        thoughts: [
            "When in doubt, I like to range bet monotone flops for a small sizing. I’m mostly repping 8x on the turn, and my 97 blocks 98 and 87, which a loose fish will have here at a decent frequency.",
            "On the river, I think they have the nut advantage with 22, 55, maybe even 33, and slightly more flushes. I wouldn’t expect them to raise a lot of their sets and flushes on a monotone flop.",
            "However, I think a lot of their range here is going to be single-diamond hands that missed and will just have to fold to a bet. We don’t block any of those. I went 2/3 pot here, but I think we can get away with betting smaller as a bluff and then folding to a jam."
        ],
        stacks: {"BTN": 36, "SB": 122.5, "BB": 100.6, "UTG": 124, "HJ": 44.6, "CO": 153.8},
        board: ["2d", "8d", "5d", "8c", "3h"],
        showdown: {},
        payout: 25.3,
        decision: 15,
        actions: [
            ["SB", "posts", 0.5], ["BB", "posts", 1], ["UTG", "raises to", 2.5], ["HJ", "folds"],
            ["CO", "calls", 2.5], ["BTN", "folds"], ["SB", "folds"], ["BB", "folds"],
            "flop", ["UTG", "bets", 2.1], ["CO", "calls", 2.1],
            "turn", ["UTG", "bets", 8], ["CO", "calls", 8],
            "river", ["UTG", "bets", 17.6], ["CO", "folds"],
        ]
    },
    {
        hero: "BTN",
        cards: ["Ac", "Qh"],
        thoughts: [
            "I actually really don’t like how I played this hand. I have good showdown value here, and this bluff makes no sense as I’m exclusively getting called by better …right?"
        ],
        stacks: {"BTN": 105.1, "SB": 101, "BB": 177.3, "UTG": 100, "HJ": 35, "CO": 101.9},
        board: ["3d", "8h", "Tc", "3s", "Td"],
        showdown: {"HJ": ["9h", "6c"]},
        payout: 22.2,
        decision: 17,
        actions: [
            ["SB", "posts", 0.5], ["BB", "posts", 1], ["UTG", "folds"], ["HJ", "calls", 1],
            ["CO", "folds"], ["BTN", "raises to", 4], ["SB", "folds"], ["BB", "folds"], ["HJ", "calls", 3],
            "flop", ["HJ", "checks"], ["BTN", "checks"],
            "turn", ["HJ", "checks"], ["BTN", "checks"],
            "river", ["HJ", "checks"], ["BTN", "bets", 7], ["HJ", "calls", 7],
        ]
    },
    {
        hero: "BB",
        cards: ["6c", "9d"],
        thoughts: [
            "This is ridiculous exploit poker. A strong player can find hero folds in spots like this (see Doug Polk vs. Phil Hellmuth on High Stakes Poker, straight over straight), but a loose-passive fish will pay off a huge bet here and almost never raise a smaller one for fear of running into a better flush.",
            "They only have 35 BB left, so the jam is about 7.8x pot effective. We get called more if we go 1.5x or pot, but they can call the jam with a worse flush about 80.7% less often than they call 1.5x or 87.1% less often than they call pot, and we end up making just as much off those hands before rake."
        ],
        stacks: {"BTN": 37, "SB": 103, "BB": 112.5, "UTG": 147.2, "HJ": 169.3, "CO": 111.4},
        board: ["6s", "9s", "2s", "4s", "9c"],
        showdown: {"BTN": ["Tc", "Js"]},
        payout: 70.4,
        decision: 15,
        actions: [
            ["SB", "posts", 0.5], ["BB", "posts", 1], ["UTG", "folds"], ["HJ", "folds"],
            ["CO", "folds"], ["BTN", "calls", 1], ["SB", "folds"], ["BB", "checks"],
            "flop", ["BB", "bets", 1], ["BTN", "calls", 1],
            "turn", ["BB", "checks"], ["BTN", "checks"],
            "river", ["BB", "bets", 110.5], ["BTN", "calls", 35],
        ]
    },
    {
        hero: "BB",
        cards: ["5d", "Qs"],
        thoughts: [
            "I could tell this was a thinking player very capable of finding bluffs, but I had noticed they were bluffing way too many rivers. This is actually a great exploit, but it can become a massive leak if your opponent picks up on it.",
            "In this case, I'd estimate that about 30% of the villain's half pot river bets were river bluffs, which interestingly means that this is one of the few spots in poker where you can probably range call your opponent and be very profitable, so Q high is a natural call."
        ],

        stacks: {"SB": 169, "BB": 140.5},
        board: ["9h", "Ts", "9c", "4h", "7d"],
        showdown: {"SB": ["6c", "2s"]},
        payout: 7.5,
        decision: 14,
        actions: [
            ["SB", "posts", 0.5], ["BB", "posts", 1], ["SB", "calls", 0.5], ["BB", "checks"],
            "flop", ["BB", "checks"], ["SB", "bets", 1], ["BB", "calls", 1],
            "turn", ["BB", "checks"], ["SB", "checks"],
            "river", ["BB", "checks"], ["SB", "bets", 2], ["BB", "calls", 2],
        ]
    },
];
