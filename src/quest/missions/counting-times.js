// Counting Robots, part 3: what multiplication means. 2 plates, then 7, then a number of plates that changes.
// Taiwan textbooks write "how many in each group" first: 🥣 on each plate × 🍽️ plates.
// Each mission lists `mistakes`: wrong programs a student is likely to try, which must fail (see test-quests.mjs).
const set = (v, value) => ({ op: "setVar", var: v, value });
const add = (v, value = 1) => ({ op: "changeVar", var: v, value });
const say = (v) => ({ op: "sayVar", var: v });
const calc = (v, a, op, b) => ({ op: "calc", var: v, mode: "set", a, calc: op, b });
const walk = (...body) => ({ until: true, do: ["move", ...body] });
const plate = add("dumplings", "perPlate");
const plates = (n) => Array(n).fill(plate);
// Walk to the flag, then add one plate after another: the long way.
const longWay = (n, ...extra) => ({ main: [set("dumplings", 0), walk(), ...plates(n), ...extra, say("dumplings")] });
// Walk to the flag, and do something at each plate on the way.
const onPlate = (...body) => ({ if: "gemHere", do: body });
const eachPlate = (...body) => ({ main: [set("dumplings", 0), walk(onPlate(...body)), say("dumplings")] });
const DINNER = { icon: "🍽️", itemVerb: "meet", win: { collect: false }, expect: "wants" };

export const countingTimes = [
  {
    id: "times-1",
    title: { en: "Two Plates of Dumplings", zh: "兩盤水餃" },
    story: {
      en: "Mom made 2 plates 🍽️ of dumplings, with the same number on each plate. The 🥣 box tells you how many are on EACH plate, and it is different on every map. How many dumplings 🥟 altogether?",
      zh: "媽媽煮了 2 盤 🍽️ 水餃，每一盤都一樣多。🥣 每盤 這個盒子寫著「一盤有幾顆」，每張地圖都不一樣。一共有幾顆 🥟 水餃？",
    },
    hint: {
      en: "Set 🥟 to 0. Each time Robo reaches a plate, change 🥟 by + 🥣 (the whole plate, not 1). Then say 🥟.",
      zh: "🥟 設為 0。Robo 每走到一盤，🥟 就改變「+ 🥣 每盤」。一盤不是一顆喔，要把整盤加進去！最後說出 🥟。",
    },
    maps: [[">**G"], [">**G"], [">**G"]],
    blocks: ["move", "setVar", "changeVar", "sayVar"],
    vars: ["dumplings", "perPlate"],
    varStart: [{ perPlate: 5 }, { perPlate: 4 }, { perPlate: 3 }],
    ...DINNER,
    wants: [10, 8, 6],
    failureHints: {
      wrongSay: {
        en: "There are 2 plates, and each one needs its own \"+ 🥣\". How many did you add?",
        zh: "一共有 2 盤，每一盤都要加一次「+ 🥣 每盤」，你加了幾次？",
      },
    },
    starter: { main: [set("dumplings", 0), "move", plate, "move", "move", say("dumplings")] },
    solution: { main: [set("dumplings", 0), "move", plate, "move", plate, "move", say("dumplings")] },
    mistakes: [
      { main: [set("dumplings", 0), "move", add("dumplings"), "move", add("dumplings"), "move", say("dumplings")] },
      { main: [set("dumplings", 0), "move", set("dumplings", "perPlate"), "move", set("dumplings", "perPlate"), "move", say("dumplings")] },
      { main: ["move", plate, "move", plate, "move", say("dumplings")] },
      { main: [set("dumplings", 10), "move", "move", "move", say("dumplings")] },
    ],
  },
  {
    id: "times-2",
    title: { en: "Seven Plates of Dumplings", zh: "七盤水餃" },
    story: {
      en: "So many guests today: 7 plates 🍽️! Robo walks past the plates one by one. But when he gets to the flag he says 7. That is how many PLATES, not how many dumplings 🥟! Fix the program so he adds a whole plate every time he reaches one.",
      zh: "今天客人好多，一共有 7 盤 🍽️！Robo 一盤一盤走過去，可是走到旗子卻說 7。那是「幾盤」，不是「幾顆」水餃 🥟！把程式修好，讓 Robo 每走到一盤，就加上一整盤。",
    },
    hint: {
      en: "Find the block that adds +1 and change it to + 🥣. Keep it inside \"if on 🍽️\", because some squares have no plate. Then watch 🥟 grow, one plate at a time!",
      zh: "找到「+1」那個方塊，改成「+ 🥣 每盤」。要留在「如果 站在 🍽️ 上」裡面，因為有些格子沒有盤子。執行的時候看看 🥟，是不是一盤一盤變多？",
    },
    maps: [[">*******G"], [">**.**.***G"], [">***.****G"]],
    blocks: ["move", "until", "if", "setVar", "changeVar", "sayVar"],
    vars: ["dumplings", "perPlate"],
    varStart: [{ perPlate: 5 }, { perPlate: 3 }, { perPlate: 4 }],
    ...DINNER,
    wants: [35, 21, 28],
    failureHints: {
      wrongSay: {
        en: "Watch 🥟 as Robo walks. On a plate, does it grow by the whole plate 🥣? On an empty square, does it stay the same?",
        zh: "看著 🥟 走一遍：走到有盤子的格子，有加上一整盤 🥣 嗎？走到空的格子，是不是沒有加？",
      },
    },
    starter: eachPlate(add("dumplings")),
    solution: eachPlate(plate),
    mistakes: [
      { main: [set("dumplings", 0), walk(plate), say("dumplings")] },
      eachPlate(set("dumplings", "perPlate")),
      { main: [walk(onPlate(plate)), say("dumplings")] },
      { main: [set("dumplings", 0), walk(onPlate(plate, say("dumplings")))] },
      { main: [set("dumplings", 0), walk(), plate, say("dumplings")] },
      longWay(7), // right number, but Robo adds nothing on the way: too many blocks
    ],
  },
  {
    id: "times-3",
    title: { en: "Eleven Plates of Dumplings", zh: "十一盤水餃" },
    story: {
      en: "The kitchen table is full of plates 🍽️. The number of plates changes every day, and one day there are 11! 🍽️ tells you how many plates, 🥣 how many dumplings on EACH plate. This time Robo does not walk past the plates, so he cannot add them one by one. He walks to the flag and says the total. How can he work it out all at once?",
      zh: "廚房桌上擺滿了一盤一盤 🍽️ 的水餃。每天的盤數都不一樣，有一天多達 11 盤！🍽️ 盤數 寫著有幾盤，🥣 每盤 寫著一盤有幾顆。這次 Robo 不會經過盤子，沒辦法走到一盤加一盤，走到旗子就要說出總數。怎麼一次算出來？",
    },
    hint: {
      en: "Adding 🥣 again and again, 🍽️ times, is the same as 🥣 × 🍽️. Use ONE block: 🧮 🥟 set to 🥣 × 🍽️. It works for any number of plates!",
      zh: "把 🥣 每盤 一直加，加「盤數」那麼多次，就是 🥣 每盤 × 🍽️ 盤數。用「一個」方塊就好：🧮 🥟 設為 🥣 每盤 × 🍽️ 盤數。不管有幾盤都會對！",
    },
    // Wide maps, so the board has room to show all three boxes under it.
    maps: [
      [">......G", "        ", " ****** ", " *****  "],
      [">......G", "        ", " ****** ", " *      "],
      [">......G", "        ", " ****** ", " ***    "],
    ],
    blocks: ["move", "until", "setVar", "changeVar", "sayVar", "calc"],
    vars: ["dumplings", "perPlate", "plates"],
    varStart: [{ perPlate: 5, plates: 11 }, { perPlate: 6, plates: 7 }, { perPlate: 4, plates: 9 }],
    ...DINNER,
    wants: [55, 42, 36],
    require: { calc: 1 },
    best: 5, // keeping the starter's "set 🥟 to 0" is fine, too
    failureHints: {
      wrongSay: {
        en: "The number of plates is different on every map. Let 🍽️ decide how many times to add: use 🧮 and ×.",
        zh: "每張地圖的盤數都不一樣，一長串加法改不完。用 🧮 和 ×，把「加幾次」交給 🍽️ 盤數。",
      },
    },
    starter: { main: [set("dumplings", 0), walk(), ...plates(2), say("dumplings")] },
    solution: { main: [walk(), calc("dumplings", "perPlate", "mul", "plates"), say("dumplings")] },
    mistakes: [
      longWay(11),
      { main: [walk(), calc("dumplings", "perPlate", "add", "plates"), say("dumplings")] },
      { main: [walk(), calc("dumplings", "perPlate", "mul", "perPlate"), say("dumplings")] },
      { main: [walk(), calc("dumplings", "perPlate", "mul", "plates"), say("plates")] },
      { main: [walk(), calc("dumplings", 5, "mul", "plates"), say("dumplings")] },
    ],
  },
];
