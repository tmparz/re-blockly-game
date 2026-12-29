// Counting Robots, part 3: what multiplication means. 2 plates, then 7, then × in place of the adding.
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
      en: "So many guests today: 7 plates 🍽️! Robo walks past them all, then says 7. That is how many PLATES, not how many dumplings 🥟! Fix it: every time he reaches a plate, he adds the whole plate.",
      zh: "今天客人好多，一共有 7 盤 🍽️！Robo 一盤一盤走過去，可是走到旗子卻說 7。那是「幾盤」，不是「幾顆」水餃 🥟！把程式修好，讓 Robo 每走到一盤，就加上一整盤。",
    },
    hint: {
      en: "Find the block that adds +1 and change it to + 🥣. Keep it inside \"if meet 🍽️\", because some squares have no plate. Then watch 🥟 grow, one plate at a time!",
      zh: "找到「+1」那個方塊，改成「+ 🥣 每盤」。要留在「如果 遇到 🍽️」裡面，因為有些格子沒有盤子。執行的時候看看 🥟，是不是一盤一盤變多？",
    },
    maps: [
      [">*******G", "         "],
      [">**.**.***G", "           "],
      [">***.****G", "          "],
    ],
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
    title: { en: "Swap It for ×", zh: "換成乘法" },
    story: {
      en: "Plates of dumplings again 🍽️. First press Run and watch Robo add them plate by plate. Then swap the adding for ONE 🧮 block with ×. Is the answer still the same?",
      zh: "又是一盤一盤的水餃 🍽️。先按「執行」，看 Robo 一盤一盤加。再把加的方塊換成「一個」🧮 乘法。答案還是一樣嗎？",
    },
    hint: {
      en: "Take out the \"if\" block with the adding inside. After the loop, before \"say\", put 🧮 🥟 set to 🥣 × 🍽️: how many on each plate × how many plates.",
      zh: "把「如果」和裡面的加法拿掉。在迴圈後面、「說出」前面，放 🧮 🥟 設為 🥣 每盤 × 🍽️ 盤數。每盤幾顆放前面，有幾盤放後面。",
    },
    // The first map is mission 33's, so the child meets the same 35 again.
    maps: [
      [">*******G", "         "],
      [">**.**.*.G", "          "],
      [">****.****G", "           "],
    ],
    blocks: ["move", "until", "if", "setVar", "changeVar", "sayVar", "calc"],
    vars: ["dumplings", "perPlate", "plates"],
    varStart: [{ perPlate: 5, plates: 7 }, { perPlate: 3, plates: 5 }, { perPlate: 4, plates: 8 }],
    ...DINNER,
    wants: [35, 15, 32],
    require: { calc: 1 },
    best: 5, // keeping the starter's "set 🥟 to 0" is fine, too
    maxBlocks: 6, // the starter fits; the starter plus a × does not, so × has to take the place of the adding
    failureHints: {
      require: {
        en: "Right number! Robo added it up plate by plate. Now swap the adding for ONE 🧮 block with ×, and see if the answer is the same.",
        zh: "數字對了！這是 Robo 一盤一盤加出來的。現在把加的方塊換成「一個」🧮 乘法，看看答案是不是一樣。",
      },
      tooManyBlocks: {
        en: "With ×, Robo does not need to add plate by plate any more. Take the adding blocks out.",
        zh: "用了乘法，就不用再一盤一盤加了，把加的方塊拿掉吧。",
      },
      wrongSay: {
        en: "Look at the boxes: 🥣 is how many on each plate, 🍽️ is how many plates. Use ×.",
        zh: "看看盒子：🥣 是一盤有幾顆，🍽️ 是有幾盤。用 × 把它們乘起來。",
      },
    },
    starter: eachPlate(plate),
    solution: { main: [walk(), calc("dumplings", "perPlate", "mul", "plates"), say("dumplings")] },
    mistakes: [
      { main: [...eachPlate(plate).main, calc("dumplings", "perPlate", "mul", "plates")] },
      { main: [set("dumplings", 0), walk(onPlate(plate)), calc("dumplings", "perPlate", "mul", "plates"), say("dumplings")] },
      { main: [walk(), calc("dumplings", "perPlate", "add", "plates"), say("dumplings")] },
      { main: [walk(), calc("dumplings", "perPlate", "mul", "perPlate"), say("dumplings")] },
      { main: [walk(), calc("dumplings", "perPlate", "mul", "plates"), say("plates")] },
      { main: [walk(), calc("dumplings", 5, "mul", "plates"), say("dumplings")] },
    ],
  },
];
