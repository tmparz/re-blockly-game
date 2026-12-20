// Counting Robots, everyday challenges: deeper counter ideas told as things a third grader does every day.
// Each mission lists `mistakes`: wrong programs a student is likely to try, which must fail (see test-quests.mjs).
const ifGem = (amount) => ({ if: "gemHere", do: ["pick", { change: amount }] });
const SPIRAL_BLOCKS = ["move", "right", "pick", "until", "if", "ifElse", "set", "change", "say"];

// Spiral paths that only turn right; the counter can count corners in "else".
const POCKET_MAPS = [
  [">*.#", "##*#", "G..#"],
  [">.**", "G##*", ".*.."],
  [">.*.*", "    .", " .G *", " *..."],
];
const PLATE_MAPS = [
  [">**.#", "###*#", "G.*.#"],
  [">*..", "###*", "G**."],
  [">...", "###*", "G*.*"],
];
const MARKET_MAPS = [
  [">*.#", "##*#", "G**#"],
  [">.**", "G##.", ".*.*"],
  [">**..", "    .", " .G *", " .*.."],
];

const pocketWalk = (onMove, onCorner) => ({ until: true, do: [{ if: "pathAhead", do: ["move", onMove], else: onCorner }] });

export const countingLife = [
  {
    id: "life-1",
    title: { en: "Sharing Cookies", zh: "分餅乾" },
    story: {
      en: "The box has 10 cookies 🍪. Each friend in line gets 2. Robo walks one step to each friend and gives out 2 cookies. Stop when the box is empty, right in front of the last friend (the flag).",
      zh: "盒子裡有 10 片餅乾 🍪，排隊的每位朋友各拿 2 片。Robo 每走一步就到下一位朋友面前，送出 2 片。盒子空了就停，剛好停在最後一位朋友（旗子）那裡。",
    },
    hint: {
      en: "Set to 10 → repeat until counter = 0 (move, change by -2). 10 → 8 → 6 → 4 → 2 → 0 is 5 friends.",
      zh: "設為 10 → 重複直到計數器 = 0（前進、改變 -2）。10 → 8 → 6 → 4 → 2 → 0，一共 5 位朋友。",
    },
    maps: [[">....G...."]],
    blocks: ["move", "set", "change", "untilCount"],
    changes: [2, -2],
    failureHints: {
      wall: {
        en: "Look at the counter: it never lands exactly on 0, so Robo can't stop. How many cookies are in the box, and does giving some away make that number go up or down?",
        zh: "看看計數器：它一直沒有剛好變成 0，所以 Robo 停不下來。盒子裡有幾片餅乾？送出去之後，數字會變多還是變少？",
      },
    },
    require: { untilCount: 1, change: 1 },
    maxBlocks: 5,
    starter: { main: [{ set: 10 }] },
    solution: { main: [{ set: 10 }, { untilCount: 0, do: ["move", { change: -2 }] }] },
    mistakes: [
      { main: [{ set: 9 }, { untilCount: 0, do: ["move", { change: -2 }] }] },
      { main: [{ set: 10 }, { untilCount: 0, do: ["move", { change: 2 }] }] },
      { main: [{ set: 10 }, { untilCount: 0, do: [{ change: -2 }] }, "move", "move", "move", "move", "move"] },
    ],
  },
  {
    id: "life-2",
    title: { en: "How Long Is the Line?", zh: "隊伍有多長？" },
    story: {
      en: "Robo is at the back of the lunch line. One kid stands on every square up to the flag at the front. How many people are in line? Don't forget Robo itself!",
      zh: "Robo 排在午餐隊伍的最後面。從這裡到最前面的旗子，每一格都站著一個人。隊伍裡一共有幾個人？別忘了 Robo 自己也算一個！",
    },
    hint: {
      en: "Robo is already person number 1 before it moves. So set the counter to 1, then add 1 after every step.",
      zh: "Robo 還沒走，就已經是第 1 個人了。所以計數器設為 1，然後每走一步加 1。",
    },
    decor: "🧒",
    maps: [[">..G"], [">.....G"], [">.G"]],
    blocks: ["move", "until", "set", "change", "say"],
    expect: "wants",
    wants: [4, 7, 3],
    starter: { main: [{ set: 0 }, { until: true, do: ["move", { change: 1 }] }, "say"] },
    solution: { main: [{ set: 1 }, { until: true, do: ["move", { change: 1 }] }, "say"] },
    mistakes: [
      { main: [{ set: 1 }, { until: true, do: ["move"] }, "say"] },
      { main: [{ set: 2 }, { until: true, do: ["move", { change: 1 }] }, "say"] },
    ],
  },
  {
    id: "life-3",
    title: { en: "Count Out Loud", zh: "邊數邊說" },
    story: {
      en: "Robo is picking apples 🍎 for Grandma. She wants to hear the count every time: \"1, 2, 3…\". Make Robo say the counter each time it picks one.",
      zh: "Robo 幫阿嬤摘蘋果 🍎。阿嬤想每摘一顆就聽到數字：「1、2、3……」。讓 Robo 每摘一顆就說出計數器。",
    },
    hint: {
      en: "Move \"say\" inside the \"if\": pick up, change by +1, THEN say. Saying before adding starts at 0.",
      zh: "把「說出」搬進「如果」裡：撿起、改變 +1，「然後」說出。先說再加的話會從 0 開始。",
    },
    icon: "🍎",
    maps: [[">*.**G"], [">**.*.*G"]],
    blocks: ["move", "pick", "until", "if", "set", "change", "say"],
    expect: "sequence",
    wants: [[1, 2, 3], [1, 2, 3, 4]],
    starter: { main: [{ set: 0 }, { until: true, do: ["move", ifGem(1)] }, "say"] },
    solution: { main: [{ set: 0 }, { until: true, do: ["move", { if: "gemHere", do: ["pick", { change: 1 }, "say"] }] }] },
    mistakes: [
      { main: [{ set: 0 }, { until: true, do: ["move", { if: "gemHere", do: ["pick", "say", { change: 1 }] }] }] },
      { main: [{ set: 0 }, { until: true, do: ["move", { if: "gemHere", do: ["pick", { change: 1 }, "say"] }] }, "say"] },
      { main: [{ set: 0 }, { until: true, do: ["move", ifGem(1), "say"] }] },
    ],
  },
  {
    id: "life-4",
    title: { en: "Pocket Money", zh: "零用錢" },
    story: {
      en: "Robo has 5 dollars. Every 🪙 coin it finds is +2 dollars. At every corner there is a candy stand, and Robo buys a 1-dollar candy. How much money does Robo have at the flag?",
      zh: "Robo 口袋裡有 5 元。每撿到一個 🪙 硬幣就多 2 元。每個轉角都有糖果攤，Robo 會買一顆 1 元的糖。走到旗子時，Robo 還有多少錢？",
    },
    hint: {
      en: "Set to 5. Path ahead → move, and if on a coin: pick up, +2. Else → turn right and -1 (the candy). Say at the flag.",
      zh: "設為 5。前方有路 → 前進，站在硬幣上就撿起、+2。否則 → 右轉並 -1（買糖）。到旗子再說出。",
    },
    icon: "🪙",
    maps: POCKET_MAPS,
    blocks: SPIRAL_BLOCKS,
    changes: [1, -1, 2, -2],
    expect: "wants",
    wants: [7, 10, 9],
    starter: { main: [{ set: 5 }, pocketWalk(ifGem(2), ["right"]), "say"] },
    solution: { main: [{ set: 5 }, pocketWalk(ifGem(2), ["right", { change: -1 }]), "say"] },
    mistakes: [
      { main: [{ set: 0 }, pocketWalk(ifGem(2), ["right", { change: -1 }]), "say"] },
      { main: [{ set: 5 }, pocketWalk(ifGem(2), ["right", { change: 1 }]), "say"] },
      { main: [{ set: 5 }, pocketWalk(ifGem(1), ["right", { change: -1 }]), "say"] },
    ],
  },
  {
    id: "life-5",
    title: { en: "Homework by Rows", zh: "每排各收幾本" },
    story: {
      en: "Robo collects homework 📒. Each straight row of desks is a different group. At every corner, tell the teacher how many books that row had, then start again from 0 for the next row. At the flag, report the last row too.",
      zh: "Robo 幫老師收作業 📒。每一排直直的桌子是一組。每到轉角，就告訴老師這一排收了幾本，然後下一排從 0 重新數。到旗子時，也要報告最後一排。",
    },
    hint: {
      en: "Else (corner): say, set counter to 0, turn right. This time setting to 0 inside the loop is what you WANT. Add one more say after the loop.",
      zh: "否則（轉角）：說出、計數器設為 0、右轉。這次在迴圈裡設為 0 是故意的！迴圈結束後再說一次。",
    },
    icon: "📒",
    maps: PLATE_MAPS,
    blocks: SPIRAL_BLOCKS,
    expect: "sequence",
    wants: [[2, 1, 1], [1, 1, 2], [0, 2, 1]],
    starter: { main: [{ set: 0 }, pocketWalk(ifGem(1), ["say", "right"]), "say"] },
    solution: { main: [{ set: 0 }, pocketWalk(ifGem(1), ["say", { set: 0 }, "right"]), "say"] },
    mistakes: [
      { main: [{ set: 0 }, pocketWalk(ifGem(1), [{ set: 0 }, "say", "right"]), "say"] },
      { main: [{ set: 0 }, pocketWalk(ifGem(1), ["say", { set: 0 }, "right"])] },
    ],
  },
  {
    id: "life-6",
    title: { en: "Treasure Map", zh: "藏寶圖" },
    story: {
      en: "The treasure map says: \"Walk 5 steps down the hall and count the 💎. Then turn right and walk ONE step for each 💎 you found. The treasure 🏁 is there!\" The gems are different on every map.",
      zh: "藏寶圖上寫著：「沿著走廊走 5 步，數一數有幾顆 💎。然後右轉，找到幾顆就走幾步，寶藏 🏁 就在那裡！」每張地圖的寶石都不一樣。",
    },
    hint: {
      en: "Set 0 → repeat 5 (move, if on a gem: pick + 1) → turn right → repeat until counter = 0 (move, -1). The counter remembers how far to walk.",
      zh: "設為 0 → 重複 5 次（前進，站在寶石上就撿起並 +1）→ 右轉 → 重複直到計數器 = 0（前進、-1）。計數器幫你記住要走幾步。",
    },
    maps: [
      [">*..*.", "#####.", "#####G", "#####.", "#####."],
      [">**.*.", "#####.", "#####.", "#####G", "#####."],
      [">..*..", "#####G", "#####.", "#####.", "#####."],
    ],
    blocks: ["move", "right", "pick", "repeat", "if", "set", "change", "untilCount"],
    require: { untilCount: 1 },
    starter: { main: [{ set: 0 }, { repeat: 5, do: ["move", ifGem(1)] }, "right"] },
    solution: {
      main: [{ set: 0 }, { repeat: 5, do: ["move", ifGem(1)] }, "right", { untilCount: 0, do: ["move", { change: -1 }] }],
    },
    mistakes: [
      { main: [{ set: 0 }, { repeat: 5, do: ["move", ifGem(1)] }, "right", { untilCount: 0, do: ["move", { change: 1 }] }] },
      { main: [{ set: 0 }, { repeat: 5, do: ["move", ifGem(1)] }, { untilCount: 0, do: ["move", { change: -1 }] }] },
      { main: [{ set: 0 }, { repeat: 5, do: ["move", ifGem(1)] }, "right", "move", "move"] },
    ],
  },
  {
    id: "life-7",
    title: { en: "Night Market Tickets", zh: "夜市集點券" },
    story: {
      en: "Final boss! Robo starts with 3 tickets 🎟️. Every balloon 🎈 it pops at the dart game gives +2 tickets. Every corner has a candy stand: Robo pays 1 ticket and says how many are left. Build a \"candy stand\" function for the corners, and say the tickets one last time at the flag.",
      zh: "最終魔王關！Robo 一開始有 3 張點券 🎟️。每射中一顆氣球 🎈 就 +2 張。每個轉角都有糖果攤：Robo 付 1 張，並說出還剩幾張。為轉角做一個「糖果攤」函式，到旗子時再說一次還剩幾張。",
    },
    hint: {
      en: "candy stand: turn right, -1, say. Main: set 3, repeat until 🏁 (path ahead → move + check for a 🎈, else → candy stand), say.",
      zh: "糖果攤：右轉、-1、說出。主程式：設為 3，重複直到 🏁（前方有路 → 前進並檢查 🎈，否則 → 糖果攤），說出。",
    },
    icon: "🎈",
    maps: MARKET_MAPS,
    blocks: [...SPIRAL_BLOCKS, "def", "call"],
    functions: ["candy"],
    changes: [1, -1, 2, -2],
    expect: "sequence",
    wants: [[4, 7, 9], [6, 7, 8, 8], [6, 7, 8, 7, 7]],
    require: { def: 1, call: 1 },
    starter: { main: [{ set: 3 }, pocketWalk(ifGem(2), [{ call: "candy" }])], defs: { candy: ["right"] } },
    solution: {
      main: [{ set: 3 }, pocketWalk(ifGem(2), [{ call: "candy" }]), "say"],
      defs: { candy: ["right", { change: -1 }, "say"] },
    },
    mistakes: [
      { main: [{ set: 3 }, pocketWalk(ifGem(2), [{ call: "candy" }]), "say"], defs: { candy: ["right", "say", { change: -1 }] } },
      { main: [{ set: 3 }, pocketWalk(ifGem(2), [{ call: "candy" }])], defs: { candy: ["right", { change: -1 }, "say"] } },
      { main: [{ set: 0 }, pocketWalk(ifGem(2), [{ call: "candy" }]), "say"], defs: { candy: ["right", { change: -1 }, "say"] } },
    ],
  },
];
