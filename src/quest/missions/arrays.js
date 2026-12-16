// Part 4 Unit 1 · Array Garden: equal groups, skip counting, rows × columns, division and area (CCSS 3.OA.A.1–3, 3.MD.C.7).
const set = (v, value) => ({ op: "setVar", var: v, value });
const add = (v, value = 1) => ({ op: "changeVar", var: v, value });
const say = (v) => ({ op: "sayVar", var: v });
const until = (v, value, body) => ({ op: "untilCmp", var: v, cmp: "eq", value, do: body });
const ahead = (body) => ({ op: "whileSense", cond: "pathAhead", do: body });
const FLOWER = { gem: "🌷" };
// Walk past every 🌷 bed; each bed is one row with ↔️ flowers in it.
const beds = (inside) => [set("total", 0), { until: true, do: ["move", { if: "gemHere", do: ["pick", add("total", "cols"), ...inside] }] }];
// rows × cols by repeated addition: add one row at a time until the counter reaches the number of rows.
const times = (target, a, b) => [set(target, 0), set("counter", 0), until("counter", b, [add(target, a), add("counter")])];
const measure = [set("length", 0), ahead(["move", add("length")]), "right", set("width", 0), ahead(["move", add("width")])];

export const arrays = [
  {
    id: "ar-1",
    title: { en: "Rows of Flowers", zh: "一排一排的花" },
    story: {
      en: "Every 🌷 bed is one row. ↔️ flowers per row tells how many flowers grow in one row. Walk to the flag. At each bed, add ↔️ flowers per row to the 🧮 total. How many flowers are there?",
      zh: "每個 🌷 花圃是一排。↔️ 每排幾朵 告訴你一排有幾朵花。走到旗子，每經過一個花圃，就把 ↔️ 每排幾朵 加進 🧮 總和。一共有幾朵花？",
    },
    hint: { en: "Set 🧮 total to 0 → repeat until 🏁 (move, if on 🌷: pick up, change 🧮 total by + ↔️ flowers per row) → say 🧮 total. Find + ↔️ flowers per row in the menu on the change block.", zh: "🧮 總和 設為 0 → 重複直到 🏁（前進，如果站在 🌷 上：撿起，🧮 總和 改變 + ↔️ 每排幾朵）→ 說出 🧮 總和。「+ ↔️ 每排幾朵」在改變積木的選單裡。" },
    maps: [[">*.*.*G"], [">*.*G"], [">.*.*.*.*G"]],
    varStart: [{ cols: 4 }, { cols: 5 }, { cols: 2 }],
    blocks: ["move", "until", "if", "pick", "setVar", "changeVar", "sayVar"],
    vars: ["total", "cols"],
    look: FLOWER,
    expect: "wants",
    wants: [12, 10, 8],
    require: { changeVar: 1 },
    starter: { main: [set("total", 0), { until: true, do: ["move", { if: "gemHere", do: ["pick"] }] }, say("total")] },
    solution: { main: [...beds([]), say("total")] },
  },
  {
    id: "ar-2",
    title: { en: "Skip Counting", zh: "跳著數" },
    story: {
      en: "Skip count out loud! After each 🌷 bed, say the 🧮 total so far: 3, 6, 9…",
      zh: "跳著數出來！每經過一個 🌷 花圃，就說出目前的 🧮 總和：3、6、9……",
    },
    hint: { en: "Put \"say 🧮 total\" inside the \"if on 🌷\" block, right after you add ↔️ flowers per row.", zh: "把「說出 🧮 總和」放進「如果站在 🌷 上」裡面，緊接在加 ↔️ 每排幾朵 之後。" },
    maps: [[">*.*.*G"], [">*.*.*.*G"]],
    varStart: [{ cols: 3 }, { cols: 5 }],
    blocks: ["move", "until", "if", "pick", "setVar", "changeVar", "sayVar"],
    vars: ["total", "cols"],
    look: FLOWER,
    expect: "sequence",
    wants: [[3, 6, 9], [5, 10, 15, 20]],
    starter: { main: [...beds([]), say("total")] },
    solution: { main: beds([say("total")]) },
  },
  {
    id: "ar-3",
    title: { en: "The Forgetful Gardener", zh: "健忘的園丁" },
    story: {
      en: "🐞 Robo always says only ONE row of flowers. Something sets 🧮 total back to 0 again and again. Find the bug!",
      zh: "🐞 Robo 每次都只說出「一排」的花。有東西一直把 🧮 總和設回 0。找出蟲在哪裡！",
    },
    hint: { en: "Set 🧮 total to 0 only once, before the loop starts.", zh: "🧮 總和只要在迴圈開始前設成 0 一次。" },
    maps: [[">*.*.*.*G"], [">*.*G"]],
    varStart: [{ cols: 2 }, { cols: 5 }],
    blocks: ["move", "until", "if", "pick", "setVar", "changeVar", "sayVar"],
    vars: ["total", "cols"],
    look: FLOWER,
    expect: "wants",
    wants: [8, 10],
    starter: { main: [{ until: true, do: ["move", { if: "gemHere", do: ["pick", set("total", 0), add("total", "cols")] }] }, say("total")] },
    solution: { main: [...beds([]), say("total")] },
  },
  {
    id: "ar-4",
    title: { en: "Rows × Columns", zh: "排數 × 每排幾個" },
    story: {
      en: "This garden has ↕️ rows. Every row has the same number of flowers: ↔️ flowers per row. Don't walk to every flower! Add ↔️ flowers per row to the 🧮 total once for each row, then go to the flag and say the 🧮 total.",
      zh: "這座花園的排數是 ↕️ 排數，每排的花一樣多，是 ↔️ 每排幾朵。不用走到每一朵花旁邊！每一排就把 ↔️ 每排幾朵 加進 🧮 總和 一次，再走到旗子說出 🧮 總和。",
    },
    hint: { en: "🔢 counter counts the rows you added: repeat until 🔢 counter = ↕️ rows (🧮 total + ↔️ flowers per row, 🔢 counter +1).", zh: "🔢 計數器 記住加了幾排：重複直到 🔢 計數器 = ↕️ 排數（🧮 總和 + ↔️ 每排幾朵，🔢 計數器 +1）。" },
    maps: [["****", "****", "****", ">..G"], ["*****", "*****", ">...G"], ["**", "**", "**", "**", ">G"]],
    varStart: [{ rows: 3, cols: 4 }, { rows: 2, cols: 5 }, { rows: 4, cols: 2 }],
    blocks: ["move", "until", "setVar", "changeVar", "sayVar", "untilCmp"],
    vars: ["total", "rows", "cols", "counter"],
    look: FLOWER,
    win: { exactGems: 0 },
    expect: "wants",
    wants: [12, 10, 8],
    require: { untilCmp: 1 },
    starter: { main: [{ until: true, do: ["move"] }, say("total")] },
    solution: { main: [{ until: true, do: ["move"] }, ...times("total", "cols", "rows"), say("total")] },
  },
  {
    id: "ar-5",
    title: { en: "Share the Flowers", zh: "分花朵" },
    story: {
      en: "We need to plant 🌷 flowers. Each row holds ↔️ flowers per row. How many ↕️ rows do we need? Add one row at a time until the 🧮 total is the same as 🌷 flowers.",
      zh: "要種的花有 🌷 花朵數 這麼多，每排種 ↔️ 每排幾朵。需要幾排（↕️ 排數）？一排一排加，直到 🧮 總和 等於 🌷 花朵數。",
    },
    hint: { en: "↕️ rows = 0, 🧮 total = 0 → repeat until 🧮 total = 🌷 flowers (🧮 total + ↔️ flowers per row, ↕️ rows +1) → say ↕️ rows.", zh: "↕️ 排數 = 0，🧮 總和 = 0 → 重複直到 🧮 總和 = 🌷 花朵數（🧮 總和 + ↔️ 每排幾朵，↕️ 排數 +1）→ 說出 ↕️ 排數。" },
    maps: [["************", ">G"], ["**********", ">G"], ["********", ">G"]],
    varStart: [{ flowers: 12, cols: 4 }, { flowers: 10, cols: 5 }, { flowers: 8, cols: 2 }],
    blocks: ["move", "setVar", "changeVar", "sayVar", "untilCmp"],
    vars: ["rows", "total", "flowers", "cols"],
    look: FLOWER,
    win: { exactGems: 0 },
    expect: "wants",
    wants: [3, 2, 4],
    starter: { main: ["move", say("rows")] },
    solution: { main: ["move", set("rows", 0), set("total", 0), until("total", "flowers", [add("total", "cols"), add("rows")]), say("rows")] },
  },
  {
    id: "ar-6",
    title: { en: "Measure the Garden", zh: "量一量花園" },
    story: {
      en: "Walk along the top to measure the 📏 length, turn right and measure the 📐 width. Then find the 🟩 area: 📏 length × 📐 width.",
      zh: "沿著上面走，量出 📏 長；右轉，再量出 📐 寬。最後算出 🟩 面積：📏 長 × 📐 寬。",
    },
    hint: { en: "While path ahead (move, 📏 length +1) → turn right → while path ahead (move, 📐 width +1) → add 📏 length to 🟩 area once for each step of 📐 width.", zh: "當前方有路（前進，📏 長 +1）→ 右轉 → 當前方有路（前進，📐 寬 +1）→ 📐 寬 有幾步，就把 📏 長 加進 🟩 面積 幾次。" },
    maps: [[">....", "****.", "****.", "****G"], [">...", "***.", "***G"], [">..", "**.", "**.", "**.", "**G"]],
    blocks: ["move", "right", "whileSense", "setVar", "changeVar", "sayVar", "untilCmp"],
    vars: ["length", "width", "area", "counter"],
    look: FLOWER,
    win: { exactGems: 0 },
    expect: "wants",
    wants: [12, 6, 8],
    starter: { main: measure },
    solution: { main: [...measure, ...times("area", "length", "width"), say("area")] },
  },
  {
    id: "ar-7",
    title: { en: "Garden Report", zh: "花園報告" },
    story: {
      en: "⭐ Boss: report every garden in order: 📏 length, 📐 width, then 🟩 area. Look at maps 2 and 3: does turning a garden change its area?",
      zh: "⭐ 魔王關：依照順序報告每座花園：📏 長、📐 寬，再說 🟩 面積。看看地圖 2 和 3：花園轉個方向，面積會變嗎？",
    },
    hint: { en: "Measure both sides, find 🟩 area, then say 📏 length, 📐 width, 🟩 area.", zh: "量出兩邊，算出 🟩 面積，再依序說出 📏 長、📐 寬、🟩 面積。" },
    maps: [[">...", "***.", "***.", "***G"], [">......", "******.", "******G"], [">..", "**.", "**.", "**.", "**.", "**.", "**G"]],
    blocks: ["move", "right", "whileSense", "setVar", "changeVar", "sayVar", "untilCmp"],
    vars: ["length", "width", "area", "counter"],
    look: FLOWER,
    win: { exactGems: 0 },
    expect: "sequence",
    wants: [[3, 3, 9], [6, 2, 12], [2, 6, 12]],
    starter: { main: [...measure, say("length"), say("width")] },
    solution: { main: [...measure, ...times("area", "length", "width"), say("length"), say("width"), say("area")] },
  },
];

export const ARRAYS_PATH = [
  ["ar-1", "easy", { en: "Equal groups: add the same number for every group.", zh: "相等的組：每一組都加同樣的數。" }],
  ["ar-2", "easy", { en: "Skip counting is adding the same number again and again.", zh: "跳著數，就是一直加同一個數。" }],
  ["ar-3", "easy", { en: "Set the starting value once, before the loop.", zh: "起始值只在迴圈前設一次。" }],
  ["ar-4", "medium", { en: "rows × columns = add a row, once for every row.", zh: "排數 × 每排幾個 = 每一排加一次。" }],
  ["ar-5", "medium", { en: "Division asks: how many equal groups?", zh: "除法在問：可以分成幾個相等的組？" }],
  ["ar-6", "hard", { en: "Area = length × width.", zh: "面積 = 長 × 寬。" }],
  ["ar-7", "hard", { en: "3 × 6 and 6 × 3 cover the same area.", zh: "3 × 6 和 6 × 3 的面積一樣大。" }],
];
