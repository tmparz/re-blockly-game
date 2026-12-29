// Counting Robots, multiplication part 2: "times as many", and why the group size and the number of groups
// are not the same thing (Taiwan textbooks write "how many in each" first). The dumpling missions come before these.
// Each mission lists `mistakes`: wrong programs a student is likely to try, which must fail (see test-quests.mjs).
import { FILL, MEET, add, calc, put, say, set, times, walk } from "./dsl.js";

const FILL_BLOCKS = ["move", "repeatVar", "put"];
const MATH = ["move", "until", "setVar", "changeVar", "sayVar", "calc"];

export const countingGroups = [
  {
    id: "mul-1",
    title: { en: "Three Times as Many", zh: "哥哥的彈珠" },
    story: {
      en: "👦 Little brother has a few marbles 🔵. 🧑 Big brother has 🔁 TIMES as many. The boxes tell you both numbers, and they change on every map. How many marbles does big brother have? Someone already wrote a program, but it is wrong!",
      zh: "👦 弟弟有幾顆彈珠 🔵，🧑 哥哥的彈珠是弟弟的 🔁 幾倍。這兩個數字都寫在盒子裡，每張地圖都不一樣。哥哥有幾顆彈珠？有人寫好了程式，可是答案不對！",
    },
    hint: {
      en: "\"3 times as many\" does not mean \"3 more\". It means 3 groups, each as big as little brother's. So use ×: 🧮 🧑 set to 👦 × 🔁.",
      zh: "「3 倍」不是「多 3 顆」喔！3 倍是有 3 份，每一份都跟弟弟的一樣多。所以要用 ×：🧮 🧑 設為 👦 弟弟 × 🔁 幾倍。",
    },
    maps: [
      ["  ****  ", "        ", ">......G"],
      [" *****  ", "        ", ">......G"],
      ["  ***   ", "        ", ">......G"],
    ],
    blocks: MATH,
    vars: ["little", "times", "big"],
    varStart: [{ little: 4, times: 3 }, { little: 5, times: 2 }, { little: 3, times: 6 }],
    icon: "🔵",
    ...MEET,
    expect: "wants",
    wants: [12, 10, 18],
    require: { calc: 1 },
    failureHints: {
      wrongSay: {
        en: "\"Times as many\" and \"more\" are different. 3 times as many = 3 groups of little brother's marbles.",
        zh: "「幾倍」和「多幾顆」不一樣喔。3 倍就是把弟弟的彈珠拿 3 份。",
      },
    },
    starter: { main: [walk(), calc("big", "little", "add", "times"), say("big")] },
    solution: { main: [walk(), calc("big", "little", "mul", "times"), say("big")] },
    mistakes: [
      { main: [walk(), calc("big", "little", "mul", "little"), say("big")] },
      { main: [walk(), calc("big", "little", "mul", "times"), say("times")] },
      { main: [walk(), calc("big", "little", "mul", 3), say("big")] },
    ],
  },
  {
    id: "mul-2",
    title: { en: "Oops, the Treasure Chests!", zh: "寶箱裝錯了" },
    story: {
      en: "Every treasure chest 🧰 must be filled with exactly the number in 💎. But the two boxes got swapped in Robo's program! Press Run to see what goes wrong, then fix it.",
      zh: "每個寶箱 🧰 都要剛好裝 💎 每箱 那麼多顆。可是 Robo 的程式把兩個盒子放反了！先按「執行」看看會發生什麼事，再幫它修好。",
    },
    hint: {
      en: "Repeat how many times? Once for each chest: 🧰. Put how many each time? What one chest needs: 💎. Change the two dropdowns.",
      zh: "要重複幾次？有幾個寶箱就做幾次：🧰 箱數。每次要放幾顆？一個寶箱要裝幾顆就放幾顆：💎 每箱。把兩個選單換過來就好。",
    },
    maps: [[">***   "], [">****  "], [">**    "]],
    need: [5, 2, 6],
    blocks: FILL_BLOCKS,
    vars: ["chests", "perChest"],
    varStart: [{ chests: 3, perChest: 5 }, { chests: 4, perChest: 2 }, { chests: 2, perChest: 6 }],
    icon: "🧰",
    ...FILL,
    failureHints: {
      wall: {
        en: "There are no more chests! Should \"repeat\" use the number of chests, or how many go in each?",
        zh: "已經沒有寶箱了，Robo 還在往前走！「重複幾次」要放箱數，還是每箱幾顆？",
      },
      putMore: {
        en: "How many go in ONE chest? That is the number to put down each time.",
        zh: "「一個」寶箱要裝幾顆？那才是每次要放下的數字。",
      },
    },
    starter: { main: [times("perChest", "move", put("chests"))] },
    solution: { main: [times("chests", "move", put("perChest"))] },
    mistakes: [
      { main: [times("chests", "move", put(1))] },
      { main: [times("chests", "move", put("chests"))] },
      { main: [times(3, "move", put("perChest"))] },
    ],
  },
  {
    id: "mul-3",
    title: { en: "Birthday Candy Bags", zh: "生日糖果袋" },
    story: {
      en: "It's Robo's birthday! Every bag 🛍️ gets the same number of candies: 🤏. Fill all the bags, add up the candies as you go, and say how many candies 🍬 Robo used altogether.",
      zh: "Robo 生日，要幫每位同學準備一袋糖果 🛍️，每個袋子都放 🤏 每袋 那麼多顆。一邊裝、一邊把糖果加起來，最後說出一共用了幾顆 🍬 糖果。",
    },
    hint: {
      en: "First think about ONE bag: move, put 🤏, 🍬 + 🤏, move (over the gap). Then repeat it once for each bag: 🛍️ times. Set 🍬 to 0 first, and say it at the end.",
      zh: "先想「裝一袋」要做什麼：前進、放下 🤏 每袋、🍬 糖果改變「+ 🤏 每袋」、再前進走過空格。有幾袋就重複幾次：🛍️ 袋數。🍬 要先設為 0，最後再說出來。",
    },
    maps: [[">*.*.*.*."], [">*.*.    "], [">*.*.*.*.*."]],
    need: [3, 5, 2],
    blocks: [...FILL_BLOCKS, "setVar", "changeVar", "sayVar"],
    vars: ["bags", "perBag", "candies"],
    varStart: [{ bags: 4, perBag: 3 }, { bags: 2, perBag: 5 }, { bags: 5, perBag: 2 }],
    icon: "🛍️",
    ...FILL,
    expect: "wants",
    wants: [12, 10, 10],
    failureHints: {
      wall: {
        en: "Robo ran out of road. How many bags are there? That is how many times to repeat.",
        zh: "路走完了！想想看有幾袋，就重複幾次。",
      },
      wrongSay: {
        en: "Each bag uses a whole group of candies, so add 🤏 each time, not 1.",
        zh: "裝一袋就用掉「一整份」糖果，所以每次要加 🤏 每袋，不是加 1。",
      },
      noSpot: {
        en: "There is an empty square between the bags. Robo has to walk past it, too.",
        zh: "袋子和袋子中間有一格空格，也要走過去喔。",
      },
    },
    starter: { main: [set("candies", 0), times("bags", "move", put("perBag"))] },
    solution: { main: [set("candies", 0), times("bags", "move", put("perBag"), add("candies", "perBag"), "move"), say("candies")] },
    mistakes: [
      { main: [set("candies", 0), times("perBag", "move", put("bags"), add("candies", "bags"), "move"), say("candies")] },
      { main: [set("candies", 0), times("bags", "move", put("perBag"), add("candies"), "move"), say("candies")] },
      { main: [set("candies", 0), times("bags", "move", put("perBag"), add("candies", "bags"), "move"), say("candies")] },
      { main: [set("candies", 0), times("bags", "move", put("perBag"), add("candies", "perBag")), say("candies")] },
    ],
  },
  {
    id: "mul-4",
    title: { en: "Every × Tells a Story", zh: "算式會說故事" },
    story: {
      en: "There are 🧒 kids in the classroom, and each one gets 🤲 pencils. How many pencils ✏️ altogether? Write it the way we learned: how many EACH one gets first, then how many kids. (The question says the kids first. Be careful!)",
      zh: "教室裡有 🧒 幾位小朋友，每人要發 🤲 幾枝鉛筆，一共要準備幾枝 ✏️ 鉛筆？算式要先寫「每人幾枝」，再寫「有幾個人」。題目先說人數，小心喔！",
    },
    hint: {
      en: "3 × 4 says \"3 each, 4 kids\". 4 × 3 says \"4 each, 3 kids\". Both make 12, but the stories are different! Use 🧮 ✏️ set to 🤲 × 🧒.",
      zh: "3 × 4 是「每人 3 枝，有 4 個人」；4 × 3 是「每人 4 枝，有 3 個人」。答案都是 12，故事卻不一樣！用 🧮 ✏️ 設為 🤲 每人 × 🧒 小朋友。",
    },
    maps: [[">****..G"], [">***.***G"], [">.*.*.*G"]],
    blocks: MATH,
    vars: ["kids", "share", "pencils"],
    varStart: [{ kids: 4, share: 3 }, { kids: 6, share: 2 }, { kids: 3, share: 7 }],
    icon: "🧒",
    ...MEET,
    expect: "wants",
    wants: [12, 12, 21],
    require: { calc: 1 },
    mulOrder: [["share", "kids"]],
    failureHints: {
      mulOrder: {
        en: "On map 1, your × says \"4 pencils each, 3 kids\". Put how many EACH kid gets first, then the number of kids.",
        zh: "拿地圖 1 來說，你的算式是「每人 4 枝，有 3 個人」，可是題目是每人 3 枝、有 4 個人。把 🤲 每人放前面，🧒 小朋友放後面。",
      },
    },
    starter: { main: [walk(), calc("pencils", "kids", "mul", "share"), say("pencils")] },
    solution: { main: [walk(), calc("pencils", "share", "mul", "kids"), say("pencils")] },
    mistakes: [
      { main: [walk(), calc("pencils", "share", "add", "kids"), say("pencils")] },
      { main: [walk(), calc("pencils", "share", "mul", "share"), say("pencils")] },
    ],
  },
  {
    id: "mul-5",
    title: { en: "Turn the Stickers", zh: "轉個方向看" },
    story: {
      en: "The stickers ⭐ make a rectangle. Look across: ➡️ in each row, ⬇️ rows. Now tilt your head and look down: each column has as many as there were rows! Work it out both ways, and say 👀 across first, then 🙃 sideways.",
      zh: "貼紙 ⭐ 排成一個長方形。橫著看：每排有 ➡️ 幾張，有 ⬇️ 幾排。把頭歪過來，直著看：每一行的張數，就是原本的排數！兩種看法各算一次，先說 👀 橫著看，再說 🙃 直著看。",
    },
    hint: {
      en: "Across: 👀 set to ➡️ × ⬇️. Sideways, each group is now ⬇️ big and there are ➡️ groups: 🙃 set to ⬇️ × ➡️. Same stickers, same answer, a different story!",
      zh: "橫著看：👀 設為 ➡️ 每排 × ⬇️ 排數。直著看，每份變成 ⬇️ 排數那麼多，有 ➡️ 每排那麼多份：🙃 設為 ⬇️ 排數 × ➡️ 每排。貼紙沒變，答案就一樣，可是故事不一樣！",
    },
    maps: [
      ["  *****  ", "  *****  ", "  *****  ", "         ", ">.......G"],
      ["  ****   ", "  ****   ", "         ", ">.......G"],
      ["   ***   ", "   ***   ", "   ***   ", "   ***   ", "         ", ">.......G"],
    ],
    blocks: MATH,
    vars: ["perRow", "rows", "across", "sideways"],
    varStart: [{ perRow: 5, rows: 3 }, { perRow: 4, rows: 2 }, { perRow: 3, rows: 4 }],
    icon: "⭐",
    ...MEET,
    expect: "sequence",
    wants: [[15, 15], [8, 8], [12, 12]],
    require: { calc: 2 },
    mulOrder: [["perRow", "rows"], ["rows", "perRow"]],
    failureHints: {
      wrongSay: {
        en: "Robo needs two answers: 👀 across, then 🙃 sideways.",
        zh: "要算兩次、說兩次：先說 👀 橫著看，再說 🙃 直著看。",
      },
      mulOrder: {
        en: "Both × say the same thing. Sideways, how many are in each group? Swap the two boxes in the second one.",
        zh: "兩個算式說的是同一個故事。直著看的時候，「每份」有幾張？把第二個算式的兩個盒子對調看看。",
      },
    },
    starter: { main: [walk(), calc("across", "perRow", "mul", "rows"), say("across")] },
    solution: { main: [walk(), calc("across", "perRow", "mul", "rows"), calc("sideways", "rows", "mul", "perRow"), say("across"), say("sideways")] },
    mistakes: [
      { main: [walk(), calc("across", "perRow", "mul", "rows"), calc("sideways", "perRow", "mul", "rows"), say("across"), say("sideways")] },
      { main: [walk(), calc("across", "perRow", "mul", "rows"), calc("sideways", "rows", "add", "perRow"), say("across"), say("sideways")] },
      { main: [walk(), calc("across", "perRow", "mul", "rows"), say("across"), say("across")] },
    ],
  },
];
