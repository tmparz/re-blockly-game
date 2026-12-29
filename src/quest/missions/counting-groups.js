// Counting Robots, multiplication part 2: "times as many", and why the group size and the number of groups
// are not the same thing (Taiwan textbooks write "how many in each" first). The dumpling missions come before these.
// Each mission lists `mistakes`: wrong programs a student is likely to try, which must fail (see test-quests.mjs).
import { FILL, MEET, add, calc, put, say, set, times, walk } from "./dsl.js";

const FILL_BLOCKS = ["move", "repeatVar", "put"];
// Put this many down at every place Robo meets on the way.
const give = (value) => ({ if: "gemHere", do: [put(value)] });
// Add the stickers row by row on the way down, then column by column on the way to the flag.
const turnStickers = (columns, inColumn) => ({ main: [
  times("rows", "move", add("across", "perRow")), say("across"), "left",
  times(columns, add("sideways", inColumn), "move"), say("sideways"),
] });

export const countingGroups = [
  {
    id: "mul-1",
    title: { en: "3 Times Means 3 Groups", zh: "3 倍就是 3 份" },
    story: {
      en: "🧑 Big brother has 🔁 TIMES as many marbles as 👦 little brother. Robo packs them into bags 👛, but he thinks \"3 times\" means \"3 more\"! Fix it, then say how many big brother has.",
      zh: "🧑 哥哥的彈珠是 👦 弟弟的 🔁 幾倍。Robo 幫哥哥一袋一袋裝好 👛，可是他以為「3 倍」就是「多 3 顆」！幫他改對，再說出哥哥有幾顆。",
    },
    hint: {
      en: "3 times = 3 groups, and each group is as big as little brother's. So put down 👦 in every bag, not 1. Then change + to ×: 🧮 🧑 set to 👦 × 🔁.",
      zh: "3 倍就是 3 份，每一份都跟弟弟的一樣多。所以每一袋要放下 👦 弟弟，不是放 1 顆。算哥哥的彈珠也要把 + 改成 ×：🧮 🧑 設為 👦 弟弟 × 🔁 幾倍。",
    },
    maps: [[">*** ", "     "], [">**  ", "     "], [">******", "       "]],
    need: [4, 5, 3],
    blocks: ["move", "repeatVar", "put", "calc", "sayVar"],
    vars: ["little", "times", "big"],
    varStart: [{ little: 4, times: 3 }, { little: 5, times: 2 }, { little: 3, times: 6 }],
    icon: "👛",
    ...FILL,
    expect: "wants",
    wants: [12, 10, 18],
    require: { calc: 1 },
    failureHints: {
      putLess: {
        en: "\"Times as many\" is not \"a few more\". Every bag needs as many marbles as little brother 👦 has.",
        zh: "「幾倍」不是「多幾顆」喔！每一袋都要跟 👦 弟弟的彈珠一樣多。",
      },
      wall: {
        en: "There are no more bags! 🔁 tells you how many groups there are.",
        zh: "已經沒有袋子了！有幾份，要看 🔁 幾倍。",
      },
      wrongSay: {
        en: "Look at the bags: every one has the same number of marbles. How do you work out equal groups in one step?",
        zh: "看看袋子，每一袋都一樣多。一樣多的好幾份，要用 + 還是 ×？",
      },
    },
    starter: { main: [times("times", "move", put(1)), calc("big", "little", "add", "times"), say("big")] },
    solution: { main: [times("times", "move", put("little")), calc("big", "little", "mul", "times"), say("big")] },
    mistakes: [
      { main: [times("times", "move", put("little")), calc("big", "little", "add", "times"), say("big")] },
      { main: [times("times", "move", put(1)), calc("big", "little", "mul", "times"), say("big")] },
      { main: [times("little", "move", put("times")), calc("big", "little", "mul", "times"), say("big")] },
      { main: [times("times", "move", put("little")), calc("big", "little", "mul", "little"), say("big")] },
      { main: [times("times", "move", put("little")), calc("big", "little", "mul", 3), say("big")] },
      { main: [times("times", "move", put("little")), calc("big", "little", "mul", "times"), say("times")] },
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
    title: { en: "How Many Each × How Many Kids", zh: "每人幾枝 × 有幾個人" },
    story: {
      en: "Every kid 🧒 gets 🤲 pencils. Let Robo hand them out, one kid after another. Then write the × just like Robo did it: how many EACH kid gets first, then how many kids. How many pencils ✏️ altogether?",
      zh: "每位小朋友 🧒 都要拿到 🤲 每人 那麼多枝鉛筆。先讓 Robo 走過去，一個一個發。再照他做的事寫算式：前面寫「每人幾枝」，後面寫「有幾個人」。一共發了幾枝 ✏️？",
    },
    hint: {
      en: "On the way: if meet 🧒, put down 🤲. Then turn the × around: 🧮 ✏️ set to 🤲 × 🧒. Robo gave 3 each to 4 kids, so it is 3 × 4.",
      zh: "走路的時候：如果遇到 🧒，就放下 🤲 每人。再把 × 前後對調：🧮 ✏️ 設為 🤲 每人 × 🧒 小朋友。Robo 每人發 3 枝，發給 4 個人，所以寫 3 × 4。",
    },
    maps: [[">*.**.*G", "        "], [">***.***G", "         "], [">.*.*.*G", "        "]],
    need: [3, 2, 7],
    blocks: ["move", "until", "if", "put", "calc", "sayVar"],
    vars: ["share", "kids", "pencils"],
    varStart: [{ kids: 4, share: 3 }, { kids: 6, share: 2 }, { kids: 3, share: 7 }],
    icon: "🧒",
    ...MEET,
    expect: "wants",
    wants: [12, 12, 21],
    require: { calc: 1 },
    mulOrder: [["share", "kids"]],
    failureHints: {
      putNone: {
        en: "The kids have no pencils yet. If Robo meets 🧒, put down 🤲.",
        zh: "小朋友手上還沒有鉛筆！走路的時候，如果遇到 🧒，就放下 🤲 每人。",
      },
      putMore: {
        en: "That is too many for one kid. How many does EACH kid get?",
        zh: "一個小朋友拿太多了！「每人」要拿幾枝？",
      },
      mulOrder: {
        en: "On map 1 Robo gave 3 pencils each to 4 kids. Your × says \"4 each, 3 kids\". Turn it around.",
        zh: "看地圖 1：Robo 每人發 3 枝，發給 4 個人。可是你的算式寫的是「每人 4 枝，有 3 個人」。把前後對調吧。",
      },
    },
    starter: { main: [walk(), calc("pencils", "kids", "mul", "share"), say("pencils")] },
    solution: { main: [walk(give("share")), calc("pencils", "share", "mul", "kids"), say("pencils")] },
    mistakes: [
      { main: [walk(give("share")), calc("pencils", "kids", "mul", "share"), say("pencils")] },
      { main: [walk(give("kids")), calc("pencils", "share", "mul", "kids"), say("pencils")] },
      { main: [walk(give(1)), calc("pencils", "share", "mul", "kids"), say("pencils")] },
      { main: [walk(put("share")), calc("pencils", "share", "mul", "kids"), say("pencils")] },
      { main: [walk(give("share")), calc("pencils", "share", "add", "kids"), say("pencils")] },
      { main: [walk(), calc("pencils", "share", "mul", "kids"), say("pencils")] },
    ],
  },
  {
    id: "mul-5",
    title: { en: "Add Across, Add Down", zh: "橫著加，直著加" },
    story: {
      en: "Robo counts the same stickers ⭐ twice. He walks down and adds row by row 👀: right! Then he walks across and adds column by column 🙃, but he still uses the numbers for rows. Fix the second part.",
      zh: "同一堆貼紙 ⭐，Robo 數兩次。先往下走，一排一排加 👀，對了！再往右走，一行一行加 🙃，可是他還在用「排」的數字。把第二次改好吧。",
    },
    hint: {
      en: "Look at map 1. Down: 3 rows, 5 in each, so repeat ⬇️ times and add ➡️. Across: 5 columns, 3 in each. So the two boxes trade places: repeat ➡️ times and add ⬇️. 5 × 3 and 3 × 5 are both 15!",
      zh: "看地圖 1。往下走：有 3 排，每排 5 張，所以重複 ⬇️ 排數 次，每次加 ➡️ 每排。往右走：有 5 行，每行 3 張，所以兩個盒子要對調：重複 ➡️ 每排 次，每次加 ⬇️ 排數。5 × 3 和 3 × 5 都是 15！",
    },
    // Robo starts above the first column, walks down it (one step for each row), then along the bottom row to the flag.
    // The empty squares around the stickers leave room for the four boxes.
    maps: [
      ["  v       ", "  *****   ", "  *****   ", "  *****G  ", "          "],
      ["  v      ", "  ****   ", "  ****G  ", "         "],
      ["   v     ", "   **    ", "   **    ", "   **G   ", "         "],
    ],
    blocks: ["move", "left", "repeatVar", "changeVar", "sayVar"],
    vars: ["perRow", "rows", "across", "sideways"],
    varStart: [
      { perRow: 5, rows: 3, across: 0, sideways: 0 }, { perRow: 4, rows: 2, across: 0, sideways: 0 }, { perRow: 2, rows: 3, across: 0, sideways: 0 },
    ],
    icon: "⭐",
    ...MEET,
    expect: "sequence",
    wants: [[15, 15], [8, 8], [6, 6]],
    failureHints: {
      notGoal: {
        en: "Some columns are not counted yet. How many columns are there? That is how many are in each row ➡️.",
        zh: "還有幾行貼紙沒有數到！一共有幾行？看看一排有幾張 ➡️，就是有幾行。",
      },
      wall: {
        en: "Robo walked too far. How many columns are there? That is how many are in each row ➡️.",
        zh: "Robo 走過頭了！一共有幾行？看看一排有幾張 ➡️，就是有幾行。",
      },
      wrongSay: {
        en: "The stickers did not change, so both answers must be the same. How many stickers are in ONE column?",
        zh: "貼紙沒有變多也沒有變少，兩次答案要一樣。直著看，「一行」有幾張？",
      },
    },
    starter: turnStickers("rows", "perRow"),
    solution: turnStickers("perRow", "rows"),
    mistakes: [turnStickers("perRow", "perRow"), turnStickers("rows", "rows"), turnStickers("perRow", 3), turnStickers(5, "rows"), turnStickers("perRow", 1)],
  },
];
