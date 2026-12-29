// Counting Robots, the last stretch: + − × ÷ together, ending with a mission that needs all four.
// (便利商店找錢、雞兔同籠 and 路邊種樹 from counting-multi.js belong to this stretch, too: see counting-path.js.)
// Each mission lists `mistakes`: wrong programs a student is likely to try, which must fail (see test-quests.mjs).
import { FILL, MEET, add, calc, put, say, set, times, walk } from "./dsl.js";

const packBoxes = times("boxes", "move", put("perBox"));
const countKids = walk({ if: "gemHere", do: [add("kids")] });
const party = (...steps) => ({ main: [set("kids", 0), countKids, ...steps, say("share")] });
const makeCookies = calc("cookies", 6, "mul", "packs");
const shareOut = calc("share", "cookies", "div", "kids");
// Three cakes: what they cost together, the price of one, and a price tag on every cake.
const spent = calc("cost", "money", "sub", "change");
const priceOfOne = calc("price", "cost", "div", 3);
const tagCakes = (value) => walk({ if: "gemHere", do: [put(value)] });

export const countingMix = [
  {
    id: "mix-1",
    title: { en: "Night Market Meatballs", zh: "夜市貢丸攤" },
    story: {
      en: "Robo helps at a night market stand. The meatballs 🍢 go into boxes 🥡, 🍡 in each. At the end a few loose ones 🔸 are left over: not enough for a box. Fill the boxes, then say how many meatballs there are altogether.",
      zh: "Robo 在夜市幫忙顧攤子。貢丸 🍢 一盒一盒裝好，每盒 🍡 幾顆，最後還有幾顆 🔸 零散的，裝不滿一盒。把盒子裝滿，再說出一共有幾顆貢丸。",
    },
    hint: {
      en: "The loose ones are not a whole box, so don't multiply them. First 🧮 🍢 set to 🍡 × 🥡, then 🍢 change by + 🔸, then say 🍢.",
      zh: "零散的不是一整盒，不能拿去乘。先算裝好的：🧮 🍢 設為 🍡 每盒 × 🥡 盒數，再把零散的加上去：🍢 改變「+ 🔸 零散」，最後說出 🍢。",
    },
    maps: [[">***     "], [">****    "], [">**      "]],
    need: [5, 6, 8],
    blocks: ["move", "repeatVar", "put", "setVar", "changeVar", "sayVar", "calc"],
    vars: ["boxes", "perBox", "extra", "balls"],
    varStart: [{ boxes: 3, perBox: 5, extra: 2 }, { boxes: 4, perBox: 6, extra: 3 }, { boxes: 2, perBox: 8, extra: 7 }],
    icon: "🥡",
    ...FILL,
    expect: "wants",
    wants: [17, 27, 23],
    require: { calc: 1 },
    mulOrder: [["perBox", "boxes"]],
    failureHints: {
      wrongSay: {
        en: "Work out the full boxes with × first, then add the loose ones.",
        zh: "先用 × 算出裝好的有幾顆，再把零散的加上去。",
      },
      mulOrder: {
        en: "How many in EACH box goes first, then the number of boxes.",
        zh: "🍡 每盒放前面，🥡 盒數放後面。",
      },
    },
    starter: { main: [packBoxes] },
    solution: { main: [packBoxes, calc("balls", "perBox", "mul", "boxes"), add("balls", "extra"), say("balls")] },
    mistakes: [
      { main: [packBoxes, calc("balls", "perBox", "mul", "boxes"), say("balls")] },
      { main: [packBoxes, calc("balls", "boxes", "add", "extra"), calc("balls", "perBox", "mul", "balls"), say("balls")] },
      { main: [times("perBox", "move", put("boxes")), calc("balls", "perBox", "mul", "boxes"), add("balls", "extra"), say("balls")] },
      { main: [packBoxes, calc("balls", "boxes", "mul", "perBox"), add("balls", "extra"), say("balls")] },
    ],
  },
  {
    id: "mix-2",
    title: { en: "How Much Is One Cake?", zh: "一個蛋糕多少錢" },
    story: {
      en: "Mom bought 3 cakes 🍰, all the same price. She paid 💰 and got 🪙 back. Robo puts a price tag on every cake, but he wrote the price of all 3 cakes together! Fix it: how much is ONE cake?",
      zh: "媽媽買了 3 個一樣的蛋糕 🍰，付了 💰，找回 🪙。Robo 要在每個蛋糕上貼價錢，可是他貼的是 3 個「一共」的錢！幫他改對，再說出「一個」蛋糕多少錢。",
    },
    hint: {
      en: "💰 − 🪙 is what all 3 cakes cost 🧾. Under it add 🧮 🏷️ set to 🧾 ÷ 3. Then put down 🏷️ on every cake, and say 🏷️.",
      zh: "💰 錢 − 🪙 找回，是 3 個蛋糕一共的錢 🧾。在它下面加上 🧮 🏷️ 設為 🧾 花費 ÷ 3。每個蛋糕都改成放下 🏷️ 每個，最後說出 🏷️。",
    },
    maps: [[">.*.*.*G", "        "], [">***..G", "       "], [">*..*.*G", "        "]],
    need: [12, 20, 15],
    hideNeed: true,
    blocks: ["move", "until", "if", "put", "calc", "sayVar"],
    vars: ["money", "change", "cost", "price"],
    varStart: [{ money: 50, change: 14 }, { money: 100, change: 40 }, { money: 50, change: 5 }],
    icon: "🍰",
    ...MEET,
    expect: "wants",
    wants: [12, 20, 15],
    require: { calc: 2 },
    failureHints: {
      putMore: {
        en: "That is too much for ONE cake. 💰 − 🪙 pays for all 3 cakes, so share it among the 3.",
        zh: "「一個」蛋糕沒有那麼貴！💰 − 🪙 是 3 個蛋糕一共的錢，要再平分成 3 個。",
      },
      putLess: {
        en: "That is too little for ONE cake. First take away the change, then divide by 3.",
        zh: "這樣太便宜了！先扣掉找回的錢，再平分成 3 個。",
      },
      wrongSay: {
        en: "The tags are right! Now say the price of ONE cake 🏷️.",
        zh: "價錢貼對了！最後要說的是「一個」蛋糕的錢 🏷️。",
      },
    },
    starter: { main: [spent, tagCakes("cost"), say("cost")] },
    solution: { main: [spent, priceOfOne, tagCakes("price"), say("price")] },
    mistakes: [
      { main: [spent, priceOfOne, tagCakes("cost"), say("price")] },
      { main: [spent, priceOfOne, tagCakes("price"), say("cost")] },
      { main: [spent, calc("price", "money", "div", 3), tagCakes("price"), say("price")] },
      { main: [calc("cost", "money", "add", "change"), priceOfOne, tagCakes("price"), say("price")] },
      { main: [calc("price", "money", "div", 3), calc("price", "price", "sub", "change"), tagCakes("price"), say("price")] },
      { main: [spent, calc("price", "cost", "sub", 3), tagCakes("price"), say("price")] },
      { main: [spent, tagCakes("price"), priceOfOne, say("price")] },
    ],
  },
  {
    id: "mix-3",
    title: { en: "The Class Party", zh: "班級同樂會" },
    story: {
      en: "Final challenge: + − × ÷ all together! Count the kids 🧒 on the way. Robo joins the party, so that is 1 more. Robo brings 🎁 packs with 6 cookies in each, but 3 cookies break. Share the good cookies 🍪 equally. How many does EACH one get?",
      zh: "最終挑戰：加減乘除全部用上！先數路上有幾個小朋友 🧒，Robo 也要一起吃，所以要多算 1 個。Robo 帶了 🎁 幾包餅乾，每包 6 片，可是有 3 片碎掉了。剩下的好餅乾 🍪 大家平分，每人可以吃幾片？",
    },
    hint: {
      en: "One step at a time. 🧒 + 1 (Robo). 🧮 🍪 set to 6 × 🎁. 🧮 🍪 set to 🍪 − 3. 🧮 🤲 set to 🍪 ÷ 🧒. Say 🤲.",
      zh: "一步一步來：🧒 再 +1（加上 Robo）→ 🧮 🍪 設為 6 × 🎁 包數 → 🧮 🍪 設為 🍪 − 3 → 🧮 🤲 設為 🍪 餅乾 ÷ 🧒 小朋友 → 說出 🤲。",
    },
    maps: [[">*.**.*.G"], [">.*..*..G"], [">**.***.G"]],
    blocks: ["move", "until", "if", "setVar", "changeVar", "sayVar", "calc"],
    vars: ["kids", "packs", "cookies", "share"],
    varStart: [{ packs: 3 }, { packs: 5 }, { packs: 4 }],
    icon: "🧒",
    ...MEET,
    expect: "wants",
    wants: [3, 9, 3],
    require: { calc: 3 },
    best: 10,
    failureHints: {
      wrongSay: {
        en: "Check each step on the trace 📋: did you count Robo? Did you take away the 3 broken cookies before sharing?",
        zh: "打開 📋 追蹤表一步一步看：有沒有把 Robo 算進去？3 片碎掉的，有沒有在平分「之前」扣掉？",
      },
    },
    starter: party(shareOut),
    solution: party(add("kids"), makeCookies, calc("cookies", "cookies", "sub", 3), shareOut),
    mistakes: [
      party(makeCookies, calc("cookies", "cookies", "sub", 3), shareOut),
      party(add("kids"), makeCookies, shareOut),
      party(add("kids"), calc("cookies", 6, "add", "packs"), calc("cookies", "cookies", "sub", 3), shareOut),
      party(add("kids"), makeCookies, shareOut, calc("share", "share", "sub", 3)),
      party(add("kids"), makeCookies, calc("cookies", "cookies", "sub", 3), calc("share", "cookies", "sub", "kids")),
    ],
  },
];
