// Part 4 Unit 2 · Fence Builder: perimeter by walking, by a pattern (4 × side, 2 × length + 2 × width), and a missing side (CCSS 3.MD.D.8).
const set = (v, value) => ({ op: "setVar", var: v, value });
const add = (v, value = 1) => ({ op: "changeVar", var: v, value });
const say = (v) => ({ op: "sayVar", var: v });
const ahead = (body) => ({ op: "whileSense", cond: "pathAhead", do: body });
const FENCE = { gem: "🌼" };
// A fenced garden: the path is the fence, the flowers inside are not picked.
const box = (w, h) => [`>${".".repeat(w - 1)}`, ...Array.from({ length: h - 2 }, () => `.${"*".repeat(w - 2)}.`), ".".repeat(w)];
const walkSide = (v) => [ahead(["move", add(v)]), "right"];
const around = (sides) => [set("perimeter", 0), { repeat: sides, do: walkSide("perimeter") }, say("perimeter")];
const sides = [set("length", 0), ahead(["move", add("length")]), "right", set("width", 0), ahead(["move", add("width")])];
const twice = [set("perimeter", 0), { repeat: 2, do: [add("perimeter", "length"), add("perimeter", "width")] }];
const BLOCKS = ["move", "right", "repeat", "whileSense", "setVar", "changeVar", "sayVar"];

export const fences = [
  {
    id: "fb-1",
    title: { en: "Walk the Fence", zh: "沿著籬笆走一圈" },
    story: {
      en: "The 🧱 perimeter is the distance all the way around. Walk along the fence, count every step, and come back to the start. Then say the 🧱 perimeter.",
      zh: "🧱 周長就是繞一圈的長度。沿著籬笆走，每一步都數，走回起點，再說出 🧱 周長。",
    },
    hint: { en: "Repeat 4 (while path ahead: move, 🧱 perimeter +1; turn right).", zh: "重複 4 次（當前方有路：前進，🧱 周長 +1；右轉）。" },
    maps: [box(5, 4), box(4, 4), box(6, 3)],
    blocks: BLOCKS,
    vars: ["perimeter"],
    look: FENCE,
    win: { exactGems: 0 },
    expect: "wants",
    wants: [14, 12, 14],
    starter: { main: [set("perimeter", 0), ahead(["move", add("perimeter")]), say("perimeter")] },
    solution: { main: around(4) },
  },
  {
    id: "fb-2",
    title: { en: "The Missing Corner", zh: "少了一個角" },
    story: {
      en: "🐞 Robo's fence count is too small, and Robo doesn't get back to the start. A rectangle has 4 sides. Find the bug!",
      zh: "🐞 Robo 算出來的籬笆太短，而且沒有走回起點。長方形有 4 個邊。找出蟲在哪裡！",
    },
    hint: { en: "How many sides does the loop walk? Count them.", zh: "迴圈走了幾個邊？數數看。" },
    maps: [box(6, 4), box(3, 3)],
    blocks: BLOCKS,
    vars: ["perimeter"],
    look: FENCE,
    win: { exactGems: 0 },
    expect: "wants",
    wants: [16, 8],
    starter: { main: around(3) },
    solution: { main: around(4) },
  },
  {
    id: "fb-3",
    title: { en: "Square Shortcut", zh: "正方形捷徑" },
    story: {
      en: "A square has 4 sides that are all the same. Measure just ONE side as 📏 length, then add 📏 length to the 🧱 perimeter four times.",
      zh: "正方形的 4 個邊都一樣長。只要量「一個」邊，記在 📏 長，再把 📏 長 加進 🧱 周長 四次。",
    },
    hint: { en: "While path ahead (move, 📏 length +1) → repeat 4 (🧱 perimeter + 📏 length) → say 🧱 perimeter.", zh: "當前方有路（前進，📏 長 +1）→ 重複 4 次（🧱 周長 + 📏 長）→ 說出 🧱 周長。" },
    maps: [box(4, 4), box(6, 6), box(3, 3)],
    blocks: BLOCKS,
    vars: ["length", "perimeter"],
    look: FENCE,
    win: { exactGems: 0 },
    expect: "wants",
    wants: [12, 20, 8],
    require: { repeat: 1 },
    starter: { main: [set("length", 0), ahead(["move", add("length")]), say("length")] },
    solution: { main: [set("length", 0), ahead(["move", add("length")]), set("perimeter", 0), { repeat: 4, do: [add("perimeter", "length")] }, say("perimeter")] },
  },
  {
    id: "fb-4",
    title: { en: "Rectangle Rule", zh: "長方形規則" },
    story: {
      en: "In a rectangle, the sides across from each other are the same. Measure 📏 length and 📐 width. Then 🧱 perimeter = 📏 length + 📐 width + 📏 length + 📐 width.",
      zh: "長方形相對的兩個邊一樣長。量出 📏 長 和 📐 寬，然後 🧱 周長 = 📏 長 + 📐 寬 + 📏 長 + 📐 寬。",
    },
    hint: { en: "Measure 📏 length, turn right, measure 📐 width → repeat 2 (🧱 perimeter + 📏 length, 🧱 perimeter + 📐 width).", zh: "量 📏 長，右轉，量 📐 寬 → 重複 2 次（🧱 周長 + 📏 長，🧱 周長 + 📐 寬）。" },
    maps: [box(5, 3), box(6, 4), box(3, 5)],
    blocks: BLOCKS,
    vars: ["length", "width", "perimeter"],
    look: FENCE,
    win: { exactGems: 0 },
    expect: "wants",
    wants: [12, 16, 12],
    starter: { main: [...sides, say("perimeter")] },
    solution: { main: [...sides, ...twice, say("perimeter")] },
  },
  {
    id: "fb-5",
    title: { en: "The Missing Side", zh: "不見的那一邊" },
    story: {
      en: "The fence has a gap! The whole fence should be 🧱 perimeter long. Walk the 3 sides that are there and count 👣 steps. The missing side is 🧱 perimeter − 👣 steps.",
      zh: "籬笆缺了一段！整圈籬笆應該有 🧱 周長 那麼長。走完還在的 3 個邊，數出 👣 步數。不見的那一邊 = 🧱 周長 − 👣 步數。",
    },
    hint: { en: "Repeat 3 (walk a side) → set 📝 answer to 🧱 perimeter → change 📝 answer by − 👣 steps → say 📝 answer.", zh: "重複 3 次（走一邊）→ 📝 答案 設為 🧱 周長 → 📝 答案 改變 − 👣 步數 → 說出 📝 答案。" },
    maps: [[">....", "#***.", "#***.", "....."], [">...", "#**.", "...."], [">.....", "#****.", "......"]],
    varStart: [{ perimeter: 14 }, { perimeter: 10 }, { perimeter: 14 }],
    blocks: BLOCKS,
    vars: ["perimeter", "steps", "answer"],
    minus: ["steps"],
    look: FENCE,
    win: { exactGems: 0 },
    expect: "wants",
    wants: [3, 2, 2],
    starter: { main: [set("steps", 0), { repeat: 3, do: walkSide("steps") }, say("steps")] },
    solution: { main: [set("steps", 0), { repeat: 3, do: walkSide("steps") }, set("answer", "perimeter"), add("answer", "-steps"), say("answer")] },
  },
  {
    id: "fb-6",
    title: { en: "Fence Report", zh: "籬笆報告" },
    story: {
      en: "⭐ Boss: the fence company needs three numbers for every garden: 📏 length, 📐 width and 🧱 perimeter, in that order.",
      zh: "⭐ 魔王關：籬笆公司要每座花園的三個數字：📏 長、📐 寬、🧱 周長，照這個順序說。",
    },
    hint: { en: "Use the Rectangle Rule, then say 📏 length, 📐 width, 🧱 perimeter.", zh: "用長方形規則，再依序說出 📏 長、📐 寬、🧱 周長。" },
    maps: [box(5, 4), box(7, 3), box(3, 5)],
    blocks: BLOCKS,
    vars: ["length", "width", "perimeter"],
    look: FENCE,
    win: { exactGems: 0 },
    expect: "sequence",
    wants: [[4, 3, 14], [6, 2, 16], [2, 4, 12]],
    starter: { main: [...sides, say("length"), say("width")] },
    solution: { main: [...sides, ...twice, say("length"), say("width"), say("perimeter")] },
  },
];

export const FENCES_PATH = [
  ["fb-1", "easy", { en: "Perimeter is the distance all the way around.", zh: "周長是繞一圈的長度。" }],
  ["fb-2", "easy", { en: "A rectangle has 4 sides, so the loop runs 4 times.", zh: "長方形有 4 個邊，迴圈要跑 4 次。" }],
  ["fb-3", "medium", { en: "Square: perimeter = 4 × side.", zh: "正方形：周長 = 4 × 邊長。" }],
  ["fb-4", "medium", { en: "Rectangle: perimeter = length + width + length + width.", zh: "長方形：周長 = 長 + 寬 + 長 + 寬。" }],
  ["fb-5", "hard", { en: "A missing side = the whole perimeter − the sides you know.", zh: "不見的邊 = 整個周長 − 知道的邊。" }],
  ["fb-6", "hard", { en: "Use the pattern instead of counting every step.", zh: "用規律，不用每一步都數。" }],
];
