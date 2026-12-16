// Part 4 Unit 3 · Data Detective: tally survey answers, read a bar graph, how many more, most popular, range, and messy data
// (CCSS 3.MD.B.3, CSTA 1B-DA-06 / 1B-DA-07). Each list item is one classmate's answer: 1 = 🍎, 2 = 🍌, 3 = 🍇, 0 = no answer.
const set = (v, value) => ({ op: "setVar", var: v, value });
const add = (v, value = 1) => ({ op: "changeVar", var: v, value });
const say = (v) => ({ op: "sayVar", var: v });
const forEach = (body) => ({ op: "forEach", do: body });
const ifCmp = (v, cmp, value, body) => ({ op: "ifCmp", var: v, cmp, value, do: body });
const ifElse = (v, cmp, value, yes, no) => ({ op: "ifElseCmp", var: v, cmp, value, do: yes, else: no });
const FRUIT = { icons: { 0: "⬜", 1: "🍎", 2: "🍌", 3: "🍇" } };
const CHART = { ...FRUIT, chart: ["apples", "bananas", "grapes"] };
const hall = (list) => [`>${".".repeat(list.length - 1)}G`];
const tally = (pairs) => pairs.map(([code, v]) => ifCmp("item", "eq", code, [add(v)]));
const zero = (names) => names.map((v) => set(v, 0));
const L1 = [1, 2, 1, 3, 1];
const L2 = [2, 2, 1, 2, 3, 2];
const L3 = [3, 1, 3, 3];
const THREE = [[1, "apples"], [2, "bananas"], [3, "grapes"]];
const counts = (list) => ({ apples: list.filter((n) => n === 1).length, bananas: list.filter((n) => n === 2).length, grapes: list.filter((n) => n === 3).length });

export const data = [
  {
    id: "dd-1",
    title: { en: "Fruit Survey", zh: "水果調查" },
    story: {
      en: "Robo asked each classmate: \"What fruit do you like best?\" Each 📦 item is one answer, and 1 means 🍎. Walk past every classmate and count the votes in 🍎 apples.",
      zh: "Robo 問每位同學：「你最喜歡什麼水果？」每個 📦 項目是一個人的答案，1 代表 🍎。走過每位同學，用 🍎 蘋果 數一數有幾票。",
    },
    hint: { en: "For each item (move; if 📦 item = 1 → 🍎 apples +1) → say 🍎 apples.", zh: "對每個項目（前進；如果 📦 項目 = 1 → 🍎 蘋果 +1）→ 說出 🍎 蘋果。" },
    maps: [hall(L1), hall(L2), hall(L3)],
    lists: [L1, L2, L3],
    blocks: ["move", "forEach", "ifCmp", "setVar", "changeVar", "sayVar"],
    vars: ["apples"],
    tokens: ["item"],
    look: FRUIT,
    expect: "wants",
    wants: [3, 1, 1],
    starter: { main: [set("apples", 0), forEach(["move"]), say("apples")] },
    solution: { main: [set("apples", 0), forEach(["move", ...tally([[1, "apples"]])]), say("apples")] },
  },
  {
    id: "dd-2",
    title: { en: "Make a Bar Graph", zh: "做一張長條圖" },
    story: {
      en: "Now count all three fruits: 1 = 🍎 apples, 2 = 🍌 bananas, 3 = 🍇 grapes. Watch the bar graph grow as Robo counts!",
      zh: "這次三種水果都要數：1 = 🍎 蘋果、2 = 🍌 香蕉、3 = 🍇 葡萄。Robo 數的時候，看長條圖一格一格長高！",
    },
    hint: { en: "Start all three at 0. For each item: move, then one \"if\" for each fruit.", zh: "三個都從 0 開始。對每個項目：前進，再每種水果各用一個「如果」。" },
    maps: [hall(L1), hall(L2), hall(L3)],
    lists: [L1, L2, L3],
    blocks: ["move", "forEach", "ifCmp", "setVar", "changeVar"],
    vars: ["apples", "bananas", "grapes"],
    tokens: ["item"],
    look: CHART,
    wantVars: [counts(L1), counts(L2), counts(L3)],
    starter: { main: [...zero(["apples", "bananas", "grapes"]), forEach(["move", ...tally([[1, "apples"]])])] },
    solution: { main: [...zero(["apples", "bananas", "grapes"]), forEach(["move", ...tally(THREE)])] },
  },
  {
    id: "dd-3",
    title: { en: "The Wrong Box", zh: "放錯盒子了" },
    story: {
      en: "🐞 The bar graph says nobody likes 🍌, but lots of classmates said 2! One vote goes into the wrong box. Find the bug.",
      zh: "🐞 長條圖說沒有人喜歡 🍌，可是很多同學都說 2！有一種票放錯盒子了。找出蟲在哪裡。",
    },
    hint: { en: "Check each \"if\": which box does 📦 item = 2 change?", zh: "檢查每個「如果」：📦 項目 = 2 的時候，改的是哪個盒子？" },
    maps: [hall(L2), hall(L1)],
    lists: [L2, L1],
    blocks: ["move", "forEach", "ifCmp", "setVar", "changeVar"],
    vars: ["apples", "bananas", "grapes"],
    tokens: ["item"],
    look: CHART,
    wantVars: [counts(L2), counts(L1)],
    starter: { main: [...zero(["apples", "bananas", "grapes"]), forEach(["move", ...tally([[1, "apples"], [2, "apples"], [3, "grapes"]])])] },
    solution: { main: [...zero(["apples", "bananas", "grapes"]), forEach(["move", ...tally(THREE)])] },
  },
  {
    id: "dd-4",
    title: { en: "How Many More?", zh: "多幾票？" },
    story: {
      en: "Read the bar graph. How many more votes do 🍎 apples have than 🍌 bananas? Take 🍌 bananas away from 🍎 apples: ➖ difference = 🍎 apples − 🍌 bananas.",
      zh: "看長條圖。🍎 蘋果 比 🍌 香蕉 多幾票？從 🍎 蘋果 拿走 🍌 香蕉：➖ 相差 = 🍎 蘋果 − 🍌 香蕉。",
    },
    hint: { en: "Set ➖ difference to 🍎 apples → change ➖ difference by − 🍌 bananas → say ➖ difference.", zh: "➖ 相差 設為 🍎 蘋果 → ➖ 相差 改變 − 🍌 香蕉 → 說出 ➖ 相差。" },
    maps: [[">G"], [">G"], [">G"]],
    varStart: [{ apples: 7, bananas: 3 }, { apples: 9, bananas: 4 }, { apples: 5, bananas: 5 }],
    blocks: ["move", "setVar", "changeVar", "sayVar"],
    vars: ["apples", "bananas", "diff"],
    minus: ["bananas"],
    look: { chart: ["apples", "bananas"] },
    expect: "wants",
    wants: [4, 5, 0],
    starter: { main: ["move", set("diff", "apples"), say("diff")] },
    solution: { main: ["move", set("diff", "apples"), add("diff", "-bananas"), say("diff")] },
  },
  {
    id: "dd-5",
    title: { en: "The Class Favorite", zh: "全班最愛" },
    story: {
      en: "Count the votes in 🍎 apples and 🍌 bananas. Then compare: if 🍎 apples > 🍌 bananas, the 📝 answer is 1 (🍎), else it is 2 (🍌). Say the winner!",
      zh: "用 🍎 蘋果 和 🍌 香蕉 數票。再比較：如果 🍎 蘋果 > 🍌 香蕉，📝 答案 就是 1（🍎），否則是 2（🍌）。說出最受歡迎的水果！",
    },
    hint: { en: "Tally both fruits → if 🍎 apples > 🍌 bananas (📝 answer = 1) else (📝 answer = 2) → say 📝 answer.", zh: "數兩種水果 → 如果 🍎 蘋果 > 🍌 香蕉（📝 答案 = 1）否則（📝 答案 = 2）→ 說出 📝 答案。" },
    maps: [hall(L1), hall(L2), hall([1, 2, 2, 1, 1])],
    lists: [L1, L2, [1, 2, 2, 1, 1]],
    blocks: ["move", "forEach", "ifCmp", "ifElseCmp", "setVar", "changeVar", "sayVar"],
    vars: ["apples", "bananas", "answer"],
    tokens: ["item"],
    look: { ...FRUIT, chart: ["apples", "bananas"] },
    expect: "wants",
    wants: [1, 2, 1],
    starter: { main: [...zero(["apples", "bananas"]), forEach(["move", ...tally([[1, "apples"], [2, "bananas"]])]), say("answer")] },
    solution: { main: [...zero(["apples", "bananas"]), forEach(["move", ...tally([[1, "apples"], [2, "bananas"]])]),
      ifElse("apples", "gt", "bananas", [set("answer", 1)], [set("answer", 2)]), say("answer")] },
  },
  {
    id: "dd-6",
    title: { en: "Tallest and Shortest", zh: "最高和最矮" },
    story: {
      en: "Our bean plants grew! The list has each plant's height in inches. How far apart are the tallest and the shortest? Keep the tallest in 🏆 biggest and the shortest in 🔻 smallest. ➖ difference = 🏆 biggest − 🔻 smallest.",
      zh: "我們的豆子長高了！串列是每株植物的高度（英寸）。最高和最矮差多少？最高的記在 🏆 最大值，最矮的記在 🔻 最小值。➖ 相差 = 🏆 最大值 − 🔻 最小值。",
    },
    hint: { en: "🏆 biggest starts at 0, 🔻 smallest starts at 10. For each item: if it is bigger than 🏆 biggest, put it there; if it is smaller than 🔻 smallest, put it there.", zh: "🏆 最大值 從 0 開始，🔻 最小值 從 10 開始。對每個項目：比 🏆 最大值 大，就記進去；比 🔻 最小值 小，也記進去。" },
    maps: [[">G"], [">G"], [">G"]],
    lists: [[5, 8, 3, 9, 6], [4, 4, 7, 2], [6, 7, 6]],
    blocks: ["move", "forEach", "ifCmp", "setVar", "changeVar", "sayVar"],
    vars: ["best", "low", "diff"],
    tokens: ["item"],
    minus: ["low"],
    expect: "wants",
    wants: [6, 5, 1],
    starter: { main: ["move", set("best", 0), set("low", 10), forEach([ifCmp("item", "gt", "best", [set("best", "item")])]), say("best")] },
    solution: { main: ["move", set("best", 0), set("low", 10), forEach([ifCmp("item", "gt", "best", [set("best", "item")]), ifCmp("item", "lt", "low", [set("low", "item")])]),
      set("diff", "best"), add("diff", "-low"), say("diff")] },
  },
  {
    id: "dd-7",
    title: { en: "Messy Data", zh: "亂糟糟的資料" },
    story: {
      en: "⭐ Boss: some classmates skipped the question, so their answer is 0 (⬜). How many classmates REALLY answered? Count every answer that is not 0.",
      zh: "⭐ 魔王關：有些同學沒有回答，所以他們的答案是 0（⬜）。到底有幾位同學「真的」回答了？數一數不是 0 的答案。",
    },
    hint: { en: "For each item (move; if 📦 item ≠ 0 → 🔢 counter +1) → say 🔢 counter.", zh: "對每個項目（前進；如果 📦 項目 ≠ 0 → 🔢 計數器 +1）→ 說出 🔢 計數器。" },
    maps: [hall([1, 0, 3, 0, 2, 1]), hall([0, 2, 2, 0]), hall([3, 1, 0, 0, 0])],
    lists: [[1, 0, 3, 0, 2, 1], [0, 2, 2, 0], [3, 1, 0, 0, 0]],
    blocks: ["move", "forEach", "ifCmp", "setVar", "changeVar", "sayVar"],
    vars: ["counter"],
    tokens: ["item"],
    look: FRUIT,
    expect: "wants",
    wants: [4, 2, 2],
    starter: { main: [set("counter", 0), forEach(["move", add("counter")]), say("counter")] },
    solution: { main: [set("counter", 0), forEach(["move", ifCmp("item", "ne", 0, [add("counter")])]), say("counter")] },
  },
];

export const DATA_PATH = [
  ["dd-1", "easy", { en: "A tally counts how many times an answer shows up.", zh: "計數是數一數某個答案出現幾次。" }],
  ["dd-2", "easy", { en: "Each bar shows one count.", zh: "每一條長條代表一個數量。" }],
  ["dd-3", "easy", { en: "Each answer must go into its own box.", zh: "每種答案要放進自己的盒子。" }],
  ["dd-4", "medium", { en: "\"How many more\" means subtract.", zh: "「多幾個」就是用減法。" }],
  ["dd-5", "medium", { en: "Compare the counts to find the favorite.", zh: "比較數量，找出最受歡迎的。" }],
  ["dd-6", "hard", { en: "Biggest − smallest shows how spread out the data is.", zh: "最大 − 最小，看出資料有多分散。" }],
  ["dd-7", "hard", { en: "Clean the data before you count it.", zh: "數之前，先把資料整理乾淨。" }],
];
