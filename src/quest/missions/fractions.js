// Part 4 Unit 5 · Fraction Path: the number line from 0 (🤖 start) to 1 whole (🏁), cut into equal parts at the | marks.
// Unit fractions, a/b, naming a fraction, one whole, and equal fractions (CCSS 3.NF.A.1–3).
const set = (v, value) => ({ op: "setVar", var: v, value });
const add = (v, value = 1) => ({ op: "changeVar", var: v, value });
const say = (v) => ({ op: "sayVar", var: v });
const until = (v, value, body) => ({ op: "untilCmp", var: v, cmp: "eq", value, do: body });
const go = { call: "go", n: "size" };
const WALK = { go: [{ repeatN: true, do: ["move"] }] };
const COUNTED = { go: [{ repeatN: true, do: ["move", add("where")] }] };
const BERRY = { gem: "🍓" };
// A number line with `parts` equal parts of `size` steps; | marks where one part ends and the next begins.
const line = (parts, size, gemAt) => {
  const cells = [">", ...Array.from({ length: parts * size }, (_, i) => ((i + 1) % size === 0 ? "|" : "."))];
  cells[cells.length - 1] = "G";
  if (gemAt != null) cells[gemAt] = "*";
  return [cells.join("")];
};
const FN = ["def", "callN", "repeatN"];
const walkParts = [set("counter", 0), until("counter", "take", [go, add("counter")])];
const name = (step) => [set("parts", 0), { until: true, do: [step, add("parts"), { if: "gemHere", do: ["pick", set("take", "parts")] }] }, say("take"), say("parts")];

export const fractions = [
  {
    id: "fr-1",
    title: { en: "Halfway There", zh: "走到一半" },
    story: {
      en: "The path from 🤖 (0) to 🏁 (1 whole) is cut into 2 equal parts. Each part is 📏 part size steps long. Stop at 1/2: walk ONE part and stop on the | mark.",
      zh: "從 🤖（0）到 🏁（1 個整體）的路，被切成 2 個一樣長的部分，每段的長度是 📏 每段長。停在 1/2：只走「一段」，停在 | 刻度上。",
    },
    hint: { en: "Use \"walk\" and pick 📏 part size for 🎛️ input.", zh: "用「走」，🎛️ 輸入 選 📏 每段長。" },
    maps: [line(2, 3), line(2, 4), line(2, 2)],
    varStart: [{ size: 3 }, { size: 4 }, { size: 2 }],
    blocks: ["move", ...FN],
    functions: ["go"],
    vars: ["size"],
    win: { goal: false, stopAt: [3, 4, 2] },
    starter: { main: [], defs: WALK },
    solution: { main: [go], defs: WALK },
  },
  {
    id: "fr-2",
    title: { en: "Three Fourths", zh: "四分之三" },
    story: {
      en: "Now the whole is cut into 4 equal parts. 3/4 means 3 of those parts. Walk 3 parts and stop.",
      zh: "這次整體被切成 4 個一樣長的部分。3/4 就是其中 3 段。走 3 段然後停下來。",
    },
    hint: { en: "Repeat 3 (walk 🎛️ 📏 part size).", zh: "重複 3 次（走 🎛️ 📏 每段長）。" },
    maps: [line(4, 2), line(4, 3), line(4, 1)],
    varStart: [{ size: 2 }, { size: 3 }, { size: 1 }],
    blocks: ["move", "repeat", ...FN],
    functions: ["go"],
    vars: ["size"],
    win: { goal: false, stopAt: [6, 9, 3] },
    starter: { main: [go], defs: WALK },
    solution: { main: [{ repeat: 3, do: [go] }], defs: WALK },
  },
  {
    id: "fr-3",
    title: { en: "Any Fraction", zh: "任何分數" },
    story: {
      en: "The ⬆️ top number of a fraction tells how many parts to walk, and 📏 part size tells how long each part is. Walk ⬆️ top number parts on every map: 2/3, 3/5 and 1/4.",
      zh: "⬆️ 分子 告訴你要走幾段，📏 每段長 告訴你每段多長。每張地圖都走 ⬆️ 分子 那麼多段：2/3、3/5、1/4。",
    },
    hint: { en: "🔢 counter = 0 → repeat until 🔢 counter = ⬆️ top number (walk 🎛️ 📏 part size, 🔢 counter +1).", zh: "🔢 計數器 = 0 → 重複直到 🔢 計數器 = ⬆️ 分子（走 🎛️ 📏 每段長，🔢 計數器 +1）。" },
    maps: [line(3, 2), line(5, 2), line(4, 3)],
    varStart: [{ size: 2, take: 2 }, { size: 2, take: 3 }, { size: 3, take: 1 }],
    blocks: ["move", "untilCmp", "setVar", "changeVar", ...FN],
    functions: ["go"],
    vars: ["size", "take", "counter"],
    win: { goal: false, stopAt: [4, 6, 3] },
    starter: { main: [{ repeat: 2, do: [go] }], defs: WALK },
    solution: { main: walkParts, defs: WALK },
  },
  {
    id: "fr-4",
    title: { en: "One Whole", zh: "一個整體" },
    story: {
      en: "Walk part by part all the way to 🏁 and count them in 🍕 parts. When you walk every part, like 4/4, you have walked 1 whole!",
      zh: "一段一段走到 🏁，用 🍕 段數 數一數有幾段。把每一段都走完，例如 4/4，就是走完 1 個整體！",
    },
    hint: { en: "🍕 parts = 0 → repeat until 🏁 (walk 🎛️ 📏 part size, 🍕 parts +1) → say 🍕 parts.", zh: "🍕 段數 = 0 → 重複直到 🏁（走 🎛️ 📏 每段長，🍕 段數 +1）→ 說出 🍕 段數。" },
    maps: [line(3, 2), line(5, 2), line(4, 3)],
    varStart: [{ size: 2 }, { size: 2 }, { size: 3 }],
    blocks: ["move", "until", "setVar", "changeVar", "sayVar", ...FN],
    functions: ["go"],
    vars: ["size", "parts"],
    expect: "wants",
    wants: [3, 5, 4],
    starter: { main: [{ until: true, do: [go] }], defs: WALK },
    solution: { main: [set("parts", 0), { until: true, do: [go, add("parts")] }, say("parts")], defs: WALK },
  },
  {
    id: "fr-5",
    title: { en: "Name the Fraction", zh: "說出分數" },
    story: {
      en: "A 🍓 sits on one of the marks. Walk part by part to 🏁 and count 🍕 parts. When you land on the 🍓, pick it up and copy 🍕 parts into ⬆️ top number. At the end, say ⬆️ top number, then 🍕 parts. If Robo says 3 and then 4, the 🍓 is at 3/4!",
      zh: "有一顆 🍓 放在某個刻度上。一段一段走到 🏁，用 🍕 段數 數段數。踩到 🍓 時撿起來，把 🍕 段數 記進 ⬆️ 分子。最後先說 ⬆️ 分子，再說 🍕 段數。如果 Robo 說 3 再說 4，🍓 就在 3/4！",
    },
    hint: { en: "After each part: 🍕 parts +1, and if on 🍓 → pick up, set ⬆️ top number to 🍕 parts. At the end say ⬆️ top number, then 🍕 parts.", zh: "每走一段：🍕 段數 +1；如果站在 🍓 上 → 撿起，⬆️ 分子 設為 🍕 段數。最後先說 ⬆️ 分子，再說 🍕 段數。" },
    maps: [line(5, 2, 4), line(4, 3, 9), line(3, 2, 2)],
    varStart: [{ size: 2 }, { size: 3 }, { size: 2 }],
    blocks: ["move", "until", "if", "pick", "setVar", "changeVar", "sayVar", ...FN],
    functions: ["go"],
    vars: ["size", "take", "parts"],
    look: BERRY,
    expect: "sequence",
    wants: [[2, 5], [3, 4], [1, 3]],
    starter: { main: [set("parts", 0), { until: true, do: [go, add("parts")] }, say("parts")], defs: WALK },
    solution: { main: name(go), defs: WALK },
  },
  {
    id: "fr-6",
    title: { en: "Steps Are Not Parts", zh: "步數不是段數" },
    story: {
      en: "🐞 On map 1 Robo says 6/8, but the path only has 4 parts! Robo is counting every step instead of every part. Find the bug.",
      zh: "🐞 在地圖 1，Robo 說 6/8，可是這條路只有 4 段！Robo 數的是每一「步」，不是每一「段」。找出蟲在哪裡。",
    },
    hint: { en: "One part = \"walk 🎛️ 📏 part size\", not one move.", zh: "一段 =「走 🎛️ 📏 每段長」，不是前進一步。" },
    maps: [line(4, 2, 6), line(2, 3, 3), line(5, 2, 8)],
    varStart: [{ size: 2 }, { size: 3 }, { size: 2 }],
    blocks: ["move", "until", "if", "pick", "setVar", "changeVar", "sayVar", ...FN],
    functions: ["go"],
    vars: ["size", "take", "parts"],
    look: BERRY,
    expect: "sequence",
    wants: [[3, 4], [1, 2], [4, 5]],
    starter: { main: name("move"), defs: WALK },
    solution: { main: name(go), defs: WALK },
  },
  {
    id: "fr-7",
    title: { en: "Same Spot!", zh: "停在同一個地方！" },
    story: {
      en: "⭐ Boss: walk ⬆️ top number parts and say 📍 position: how many steps from 0 you stopped. Maps 1 and 2 have the same whole: is 1/2 the same spot as 2/4? Map 3 asks about 3/6.",
      zh: "⭐ 魔王關：走 ⬆️ 分子 那麼多段，說出 📍 位置：停在離 0 幾步的地方。地圖 1 和 2 的整體一樣長：1/2 和 2/4 停在同一個地方嗎？地圖 3 要走 3/6。",
    },
    hint: { en: "This \"walk\" also adds 1 to 📍 position every step. Walk ⬆️ top number parts like in \"Any Fraction\", then say 📍 position.", zh: "這個「走」每走一步也會讓 📍 位置 +1。像「任何分數」一樣走 ⬆️ 分子 那麼多段，再說出 📍 位置。" },
    maps: [line(2, 4), line(4, 2), line(6, 2)],
    varStart: [{ size: 4, take: 1 }, { size: 2, take: 2 }, { size: 2, take: 3 }],
    blocks: ["move", "untilCmp", "setVar", "changeVar", "sayVar", ...FN],
    functions: ["go"],
    vars: ["size", "take", "counter", "where"],
    win: { goal: false, stopAt: [4, 4, 6] },
    expect: "wants",
    wants: [4, 4, 6],
    starter: { main: [set("where", 0), go, say("where")], defs: COUNTED },
    solution: { main: [set("where", 0), ...walkParts, say("where")], defs: COUNTED },
  },
];

export const FRACTIONS_PATH = [
  ["fr-1", "easy", { en: "1/2 is one of 2 equal parts.", zh: "1/2 是 2 個相等部分中的 1 份。" }],
  ["fr-2", "easy", { en: "3/4 is 3 parts of size 1/4.", zh: "3/4 是 3 個 1/4。" }],
  ["fr-3", "medium", { en: "The top number says how many parts to walk.", zh: "分子告訴你要走幾段。" }],
  ["fr-4", "medium", { en: "All the parts together make 1 whole.", zh: "所有的部分合起來是 1 個整體。" }],
  ["fr-5", "hard", { en: "Parts walked / all parts = the fraction.", zh: "走過的段數 ／ 全部段數 = 分數。" }],
  ["fr-6", "hard", { en: "Count equal parts, not steps.", zh: "數的是相等的段，不是步數。" }],
  ["fr-7", "hard", { en: "1/2, 2/4 and 3/6 are equal fractions.", zh: "1/2、2/4、3/6 是相等的分數。" }],
];
