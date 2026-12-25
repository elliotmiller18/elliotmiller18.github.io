// Selected single-pot hands. All amounts are in BB. Raises are street totals.
const nlhHands = [
    {
        hero: "BB",
        cards: ["Jh", "3d"],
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
        stacks: {"BTN": 38, "SB": 39, "BB": 140.4, "UTG": 100, "HJ": 22.6, "CO": 37.7},
        board: ["8s", "2h", "5s", "6c", "7h"],
        showdown: {},
        payout: 57.8,
        decision: 18,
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
];
