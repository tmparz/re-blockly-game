// Counting Robots, part 2: two boxes, then three, then everyday arithmetic (Taiwan grade 3–4 math).
// Each mission adds one idea. "*" is the main item and "o" the second kind (see engine.js parseMap).
// Each mission lists `mistakes`: wrong programs a student is likely to try, which must fail (see test-quests.mjs).
const set = (v, value) => ({ op: "setVar", var: v, value });
const add = (v, value = 1) => ({ op: "changeVar", var: v, value });
const say = (v) => ({ op: "sayVar", var: v });
const calc = (v, a, op, b, mode = "set") => ({ op: "calc", var: v, mode, a, calc: op, b });
const walk = (...body) => ({ until: true, do: ["move", ...body] });
const meet = (v) => ({ if: "gemHere", do: [add(v)] });
const meet2 = (v) => ({ if: "item2Here", do: [add(v)] });
const grab = (...body) => ({ if: "gemHere", do: ["pick", ...body] });
const TWO = ["move", "until", "if", "setVar", "changeVar", "sayVar"];
const PICK = ["move", "pick", "until", "if", "setVar", "changeVar", "sayVar", "calc"];
const MEET = ["move", "until", "if", "setVar", "changeVar", "sayVar", "calc"];
// Robo walks a path that only turns right: count 🐔 and 🐰 on the way.
const farmWalk = { until: true, do: [{ if: "pathAhead", do: ["move", meet("chick"), meet2("bunny")], else: ["right"] }] };
const FARM = { icon: "🐔", icon2: "🐰", itemVerb: "meet", win: { collect: false } };

export const countingMulti = [
  {
    id: "two-1",
    title: { en: "Chickens and Rabbits", zh: "雞和兔子" },
    story: {
      en: "On the farm road Robo meets 🐔 chickens and 🐰 rabbits. Use one box for each animal. Say the chickens first, then the rabbits.",
      zh: "Robo 走在農場的小路上，會遇到 🐔 雞和 🐰 兔子。一種動物用一個盒子來數。先說雞有幾隻，再說兔子有幾隻。",
    },
    hint: {
      en: "Set 🐔 to 0 and 🐰 to 0 → repeat until 🏁 (move, if meet 🐔 → 🐔 +1, if meet 🐰 → 🐰 +1) → say 🐔 → say 🐰.",
      zh: "🐔 和 🐰 都設為 0 → 重複直到 🏁（前進，遇到 🐔 → 🐔 +1，遇到 🐰 → 🐰 +1）→ 說出 🐔 → 說出 🐰。",
    },
    maps: [[">*o*.o*G"], [">oo*.G"], [">*.*o**G"]],
    blocks: TWO,
    vars: ["chick", "bunny"],
    ...FARM,
    expect: "sequence",
    wants: [[3, 2], [1, 2], [4, 1]],
    starter: { main: [set("chick", 0), set("bunny", 0), walk(meet("chick"))] },
    solution: { main: [set("chick", 0), set("bunny", 0), walk(meet("chick"), meet2("bunny")), say("chick"), say("bunny")] },
    mistakes: [
      { main: [set("chick", 0), set("bunny", 0), walk(meet("chick"), meet2("chick")), say("chick"), say("bunny")] },
      { main: [set("chick", 0), set("bunny", 0), walk(meet("chick"), meet2("bunny")), say("bunny"), say("chick")] },
    ],
  },
  {
    id: "two-2",
    title: { en: "Buying Drinks", zh: "買飲料" },
    story: {
      en: "Robo has 10 dollars. Every 🧃 drink costs 2 dollars. When Robo picks one up, TWO boxes change: 🧃 drinks go up and 💰 money goes down. Say the drinks, then the money left.",
      zh: "Robo 帶了 10 元，每瓶 🧃 飲料 2 元。每拿一瓶，「兩個」盒子都會變：🧃 飲料多 1 瓶，💰 錢少 2 元。先說買了幾瓶，再說還剩多少錢。",
    },
    hint: {
      en: "Set 🧃 to 0 and 💰 to 10. On a drink: pick up, 🧃 +1, 💰 -2. Say 🧃, then say 💰.",
      zh: "🧃 設為 0，💰 設為 10。拿到飲料：撿起、🧃 +1、💰 -2。先說 🧃，再說 💰。",
    },
    maps: [[">*.*G"], [">**.*G"], [">.*G"]],
    blocks: TWO.concat("pick"),
    vars: ["drinks", "money"],
    icon: "🧃",
    expect: "sequence",
    wants: [[2, 6], [3, 4], [1, 8]],
    starter: { main: [set("drinks", 0), set("money", 10), walk(grab(add("drinks"))), say("drinks"), say("money")] },
    solution: { main: [set("drinks", 0), set("money", 10), walk(grab(add("drinks"), add("money", -2))), say("drinks"), say("money")] },
    mistakes: [
      { main: [set("drinks", 0), set("money", 0), walk(grab(add("drinks"), add("money", -2))), say("drinks"), say("money")] },
      { main: [set("drinks", 0), set("money", 10), walk(grab(add("drinks"), add("money", 2))), say("drinks"), say("money")] },
    ],
  },
  {
    id: "two-3",
    title: { en: "Saving Every Day", zh: "每天存一樣多" },
    story: {
      en: "Every step is one day. Each day Robo puts the same amount 💵 into the 🐷 piggy bank. The 💵 box is already filled in, and it is different on every map. How much is in the piggy bank at the flag?",
      zh: "每走一步就是過了一天。Robo 每天都把一樣多的錢 💵 存進 🐷 撲滿。💵 每天存 這個盒子已經放好數字了，每張地圖都不一樣。走到旗子時，撲滿裡有多少錢？",
    },
    hint: {
      en: "Set 🐷 to 0 → repeat until 🏁 (move, change 🐷 by + 💵) → say 🐷. You can add a whole box to another box!",
      zh: "🐷 設為 0 → 重複直到 🏁（前進、🐷 改變「+ 💵 每天存」）→ 說出 🐷。一個盒子可以整個加到另一個盒子裡！",
    },
    maps: [[">.....G"], [">...G"], [">......G"]],
    blocks: TWO,
    vars: ["bank", "daily"],
    varStart: [{ daily: 3 }, { daily: 5 }, { daily: 4 }],
    expect: "wants",
    wants: [18, 20, 28],
    starter: { main: [set("bank", 0), walk(add("bank")), say("bank")] },
    solution: { main: [set("bank", 0), walk(add("bank", "daily")), say("bank")] },
    mistakes: [
      { main: [set("bank", 0), walk(set("bank", "daily")), say("bank")] },
      { main: [set("bank", 0), walk(add("bank", "daily")), say("daily")] },
    ],
  },
  {
    id: "two-4",
    title: { en: "Six Eggs a Basket", zh: "一籃六顆蛋" },
    story: {
      en: "Every 🧺 basket holds 6 eggs. Count the baskets, then work out the eggs with ONE block: eggs = 6 × baskets (6 in each basket, that many baskets). Multiplying is faster than adding 6 again and again!",
      zh: "每一籃 🧺 都裝 6 顆蛋。先數有幾籃，再用「一個」方塊算出蛋的數量：蛋 = 6 × 籃數（每籃 6 顆，有幾籃就乘幾）。用乘法比一直加 6 快多了！",
    },
    hint: {
      en: "Count 🧺 with pick up + 1. After the loop: 🧮 🥚 set to 6 × 🧺, then say 🥚.",
      zh: "撿起並讓 🧺 +1 來數籃數。迴圈結束後：🧮 🥚 設為 6 × 🧺，再說出 🥚。每籃幾顆放前面，有幾籃放後面。",
    },
    maps: [[">*.*.*G"], [">**.**G"], [">*.**.**G"]],
    blocks: PICK,
    vars: ["cartons", "eggs"],
    icon: "🧺",
    expect: "wants",
    wants: [18, 24, 30],
    require: { calc: 1 },
    starter: { main: [set("cartons", 0), walk(grab(add("cartons"))), say("cartons")] },
    solution: { main: [set("cartons", 0), walk(grab(add("cartons"))), calc("eggs", 6, "mul", "cartons"), say("eggs")] },
    mistakes: [
      { main: [set("cartons", 0), walk(grab(add("cartons"))), calc("eggs", 6, "add", "cartons"), say("eggs")] },
      { main: [set("cartons", 0), walk(grab(add("cartons"))), calc("eggs", 6, "mul", "cartons"), say("cartons")] },
    ],
  },
  {
    id: "two-5",
    title: { en: "Sharing Fairly", zh: "平分餅乾" },
    story: {
      en: "Robo collects 🍪 cookies and shares them fairly with 3 friends. Say how many cookies Robo found, then how many EACH friend gets.",
      zh: "Robo 撿 🍪 餅乾，要平分給 3 位朋友。先說撿到幾片，再說「每個人」可以分到幾片。",
    },
    hint: {
      en: "Count 🍪. After the loop: 🧮 🤲 set to 🍪 ÷ 3. Say 🍪, then 🤲.",
      zh: "先數 🍪。迴圈結束後：🧮 🤲 設為 🍪 ÷ 3。先說出 🍪，再說出 🤲。",
    },
    maps: [[">**.**.**G"], [">***.***.***G"], [">*.*.*G"]],
    blocks: PICK,
    vars: ["cookies", "share"],
    icon: "🍪",
    expect: "sequence",
    wants: [[6, 2], [9, 3], [3, 1]],
    require: { calc: 1 },
    starter: { main: [set("cookies", 0), walk(grab(add("cookies"))), say("cookies")] },
    solution: { main: [set("cookies", 0), walk(grab(add("cookies"))), calc("share", "cookies", "div", 3), say("cookies"), say("share")] },
    mistakes: [
      { main: [set("cookies", 0), walk(grab(add("cookies"))), calc("share", "cookies", "sub", 3), say("cookies"), say("share")] },
      { main: [set("cookies", 0), walk(grab(add("cookies"))), calc("share", "cookies", "mul", 3), say("cookies"), say("share")] },
    ],
  },
  {
    id: "three-1",
    title: { en: "How Many Animals?", zh: "一共幾隻動物？" },
    story: {
      en: "Count the 🐔 chickens and 🐰 rabbits again. This time use a THIRD box, 🐾 animals, to hold the answer: chickens + rabbits.",
      zh: "再數一次 🐔 雞和 🐰 兔子。這次用「第三個」盒子 🐾 動物 來放答案：雞 + 兔子。",
    },
    hint: {
      en: "Count 🐔 and 🐰 like before. After the loop: 🧮 🐾 set to 🐔 + 🐰, then say 🐾.",
      zh: "像之前一樣數 🐔 和 🐰。迴圈結束後：🧮 🐾 設為 🐔 + 🐰，再說出 🐾。",
    },
    maps: [[">*o.o*oG"], [">oo**.*G"], [">*.o*G"]],
    blocks: MEET,
    vars: ["chick", "bunny", "animals"],
    ...FARM,
    expect: "wants",
    wants: [5, 5, 3],
    require: { calc: 1 },
    starter: { main: [set("chick", 0), set("bunny", 0), walk(meet("chick"), meet2("bunny"))] },
    solution: {
      main: [set("chick", 0), set("bunny", 0), walk(meet("chick"), meet2("bunny")), calc("animals", "chick", "add", "bunny"), say("animals")],
    },
    mistakes: [
      { main: [set("chick", 0), set("bunny", 0), walk(meet("chick"), meet2("bunny")), calc("animals", "chick", "sub", "bunny"), say("animals")] },
      { main: [set("chick", 0), set("bunny", 0), walk(meet("chick"), meet2("bunny")), calc("animals", "chick", "add", "chick"), say("animals")] },
    ],
  },
  {
    id: "three-2",
    title: { en: "Change at the Shop", zh: "便利商店找錢" },
    story: {
      en: "Robo brings 💰 money (look at the box: it is different on each map). Every 🍙 rice ball costs 8 dollars. How much change does Robo get? Two steps: first the cost, then the change.",
      zh: "Robo 帶了 💰 錢去便利商店（看盒子，每張地圖不一樣）。每個 🍙 飯糰 8 元。Robo 可以找回多少錢？要算兩步：先算花了多少，再算找回多少。",
    },
    hint: {
      en: "Count 🍙. Then 🧮 🧾 set to 8 × 🍙, then 🧮 💰 set to 💰 − 🧾. Say 💰.",
      zh: "先數 🍙。再 🧮 🧾 設為 8 × 🍙（每個 8 元，買幾個就乘幾），然後 🧮 💰 設為 💰 − 🧾。說出 💰。",
    },
    maps: [[">*.*.*G"], [">**.***G"], [">*.**.*G"]],
    blocks: PICK,
    vars: ["rice", "cost", "money"],
    varStart: [{ money: 50 }, { money: 100 }, { money: 50 }],
    icon: "🍙",
    expect: "wants",
    wants: [26, 60, 18],
    require: { calc: 2 },
    starter: { main: [set("rice", 0), walk(grab(add("rice")))] },
    solution: {
      main: [set("rice", 0), walk(grab(add("rice"))), calc("cost", 8, "mul", "rice"), calc("money", "money", "sub", "cost"), say("money")],
    },
    mistakes: [
      { main: [set("rice", 0), walk(grab(add("rice"))), calc("cost", 8, "mul", "rice"), calc("money", "money", "sub", "rice"), say("money")] },
      { main: [set("rice", 0), walk(grab(add("rice"))), calc("cost", 8, "add", "rice"), calc("money", "money", "sub", "cost"), say("money")] },
      { main: [set("rice", 0), walk(grab(add("rice"))), calc("cost", 8, "mul", "rice"), calc("money", "money", "sub", "cost"), say("cost")] },
    ],
  },
  {
    id: "three-3",
    title: { en: "Teams of Four", zh: "四人一組" },
    story: {
      en: "The class makes teams of 4. Count the 🧒 kids Robo meets. How many full 👥 teams are there, and how many kids are 🙋 left over? Say the teams first, then the kids left over.",
      zh: "班上要 4 個人一組。數一數 Robo 遇到幾個 🧒 小朋友。可以分成幾 👥 組？還 🙋 剩下幾個人？先說組數，再說剩下幾人。",
    },
    hint: {
      en: "Count 🧒. Then 🧮 👥 set to 🧒 ÷ 4, and 🧮 🙋 set to 🧒 ÷ remainder 4. Say 👥, then 🙋.",
      zh: "先數 🧒。再 🧮 👥 設為 🧒 ÷ 4，🧮 🙋 設為 🧒「÷ 的餘數」4。先說 👥，再說 🙋。",
    },
    maps: [[">*****G"], [">***.***G"], [">**.***.****G"]],
    blocks: MEET,
    vars: ["kids", "groups", "left"],
    icon: "🧒",
    itemVerb: "meet",
    win: { collect: false },
    expect: "sequence",
    wants: [[1, 1], [1, 2], [2, 1]],
    require: { calc: 2 },
    starter: { main: [set("kids", 0), walk(meet("kids"))] },
    solution: {
      main: [set("kids", 0), walk(meet("kids")), calc("groups", "kids", "div", 4), calc("left", "kids", "mod", 4), say("groups"), say("left")],
    },
    mistakes: [
      { main: [set("kids", 0), walk(meet("kids")), calc("groups", "kids", "div", 4), calc("left", "kids", "sub", 4), say("groups"), say("left")] },
      { main: [set("kids", 0), walk(meet("kids")), calc("groups", "kids", "div", 4), calc("left", "kids", "sub", "groups"), say("groups"), say("left")] },
    ],
  },
  {
    id: "three-4",
    title: { en: "Planting Trees", zh: "路邊種樹" },
    story: {
      en: "Robo plants 🌳 trees along a road: one every 📏 gap steps, and one at BOTH ends. Count the 👣 steps of the road. How many trees? (The 📏 gap box is filled in, and it is different on each map.)",
      zh: "Robo 要在路邊種 🌳 樹：每隔 📏 幾步種一棵，路的「頭和尾」都要種。先數這條路有幾 👣 步，一共要種幾棵樹？（📏 間隔 已經放好了，每張地圖不一樣。）",
    },
    hint: {
      en: "Count 👣. Then 🧮 🌳 set to 👣 ÷ 📏. Both ends get a tree, so add 1 more. Draw it: 6 steps, a tree every 2 steps → 4 trees.",
      zh: "先數 👣。再 🧮 🌳 設為 👣 ÷ 📏。頭尾都要種，所以還要再 +1。畫畫看：6 步、每 2 步一棵 → 4 棵。",
    },
    maps: [[">.....G"], [">.....G"], [">....G"]],
    blocks: MEET,
    vars: ["steps", "gap", "trees"],
    varStart: [{ gap: 2 }, { gap: 3 }, { gap: 1 }],
    expect: "wants",
    wants: [4, 3, 6],
    require: { calc: 1 },
    starter: { main: [set("steps", 0), walk(add("steps"))] },
    solution: { main: [set("steps", 0), walk(add("steps")), calc("trees", "steps", "div", "gap"), add("trees"), say("trees")] },
    mistakes: [
      { main: [set("steps", 0), walk(add("steps")), calc("trees", "steps", "div", "gap"), say("trees")] },
      { main: [set("steps", 0), walk(add("steps")), calc("trees", "steps", "sub", "gap"), add("trees"), say("trees")] },
    ],
  },
  {
    id: "three-5",
    title: { en: "Chickens and Rabbits Together", zh: "雞兔同籠" },
    story: {
      en: "Big challenge! Robo walks around the farm and meets 🐔 chickens and 🐰 rabbits. A chicken has 2 legs and a rabbit has 4. How many 🦶 legs are there altogether?",
      zh: "大挑戰！Robo 在農場繞一圈，會遇到 🐔 雞和 🐰 兔子。一隻雞有 2 隻腳，一隻兔子有 4 隻腳。全部一共有幾隻 🦶 腳？",
    },
    hint: {
      en: "Walk: path ahead → move and count 🐔 and 🐰, else turn right. Then 🧮 🦶 set to 2 × 🐔, and 🧮 🦶 add 4 × 🐰. Say 🦶.",
      zh: "走路：前方有路 → 前進並數 🐔 和 🐰，否則右轉。接著 🧮 🦶 設為 2 × 🐔（每隻 2 隻腳），再 🧮 🦶 加上 4 × 🐰（每隻 4 隻腳）。說出 🦶。",
    },
    maps: [
      [">*o.#", "###o#", "G*.*#"],
      [">oo*", "G##.", "*o*o"],
      [">*.o*", "    .", " .G o", " *o.*"],
    ],
    blocks: [...MEET, "right", "ifElse"],
    vars: ["chick", "bunny", "legs"],
    ...FARM,
    expect: "wants",
    wants: [14, 22, 20],
    require: { calc: 2 },
    starter: { main: [set("chick", 0), set("bunny", 0), farmWalk] },
    solution: {
      main: [set("chick", 0), set("bunny", 0), farmWalk, calc("legs", 2, "mul", "chick"), calc("legs", 4, "mul", "bunny", "add"), say("legs")],
    },
    mistakes: [
      { main: [set("chick", 0), set("bunny", 0), farmWalk, calc("legs", 4, "mul", "chick"), calc("legs", 2, "mul", "bunny", "add"), say("legs")] },
      { main: [set("chick", 0), set("bunny", 0), farmWalk, calc("legs", 2, "mul", "chick"), calc("legs", 4, "mul", "bunny"), say("legs")] },
      { main: [set("chick", 0), set("bunny", 0), farmWalk, calc("legs", "chick", "add", "bunny"), calc("legs", "legs", "mul", 4), say("legs")] },
    ],
  },
];
