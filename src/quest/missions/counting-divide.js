// Counting Robots, division for a child who has not learned ÷ yet. Two questions, one block:
// "how many bags?" starts from taking away again and again (missions like 倒數、分餅乾 already did that),
// and "how many each?" starts from handing things out one at a time. Then ÷ and × check each other, then leftovers.
// Each mission lists `mistakes`: wrong programs a student is likely to try, which must fail (see test-quests.mjs).
import { FILL, MEET, add, calc, put, say, set, times, untilCmp, walk } from "./dsl.js";

const BAGS = { icon: "🛍️", ...FILL, vars: ["cookies", "perBag", "bags"] };
// Take one bag's worth of cookies away, again and again.
const bagUp = (cmp, value, ...body) => untilCmp("cookies", cmp, value, "move", put("perBag"), ...body);
const takeBag = calc("cookies", "cookies", "sub", "perBag");
// Robo walks round and round the ring of friends (the path only turns right).
const handOut = (gives, takes = -gives) => ({
  main: [untilCmp("cookies", "eq", 0, {
    if: "pathAhead", do: ["move", { if: "gemHere", do: [put(gives), add("cookies", takes)] }], else: ["right"],
  })],
});
// Share first, hand the shares out on the way, then multiply back.
const shareCookies = calc("share", "cookies", "div", "kids");
const handShares = walk({ if: "gemHere", do: [put("share")] });
const multiplyBack = calc("check", "share", "mul", "kids");

export const countingDivide = [
  {
    id: "div-1",
    title: { en: "How Many Bags?", zh: "可以裝幾袋？" },
    story: {
      en: "Robo has 🍪 cookies and puts 🤏 of them in every bag 🛍️. Keep taking away one bag's worth until there are no cookies left. How many bags 🛍️ did Robo fill? Something is missing in the program!",
      zh: "Robo 有 🍪 餅乾，每個袋子 🛍️ 要裝 🤏 每袋 那麼多片。每裝一袋，餅乾就少一份，一直裝到餅乾沒有了。一共裝了幾袋？這個程式少了一個方塊喔！",
    },
    hint: {
      en: "The cookies must get fewer every time! Inside the loop, add 🧮 🍪 set to 🍪 − 🤏. It's like counting down, but by one whole bag each time.",
      zh: "每裝一袋，餅乾就要變少！在迴圈裡加上：🧮 🍪 設為 🍪 餅乾 − 🤏 每袋。就像倒數一樣，只是一次扣掉一整袋。",
    },
    maps: [[">****   "], [">**     "], [">*****  "]],
    need: [3, 5, 2],
    blocks: ["move", "untilCmp", "put", "setVar", "changeVar", "calc", "sayVar"],
    ...BAGS,
    varStart: [{ cookies: 12, perBag: 3 }, { cookies: 10, perBag: 5 }, { cookies: 10, perBag: 2 }],
    expect: "wants",
    wants: [4, 2, 5],
    failureHints: {
      wall: {
        en: "Robo never stopped, because the 🍪 box did not reach 0. How many cookies go into each bag?",
        zh: "Robo 停不下來，因為 🍪 餅乾的數字沒有變成 0。每裝一袋，餅乾要少幾片？",
      },
    },
    starter: { main: [set("bags", 0), bagUp("eq", 0, add("bags")), say("bags")] },
    solution: { main: [set("bags", 0), bagUp("eq", 0, takeBag, add("bags")), say("bags")] },
    mistakes: [
      { main: [set("bags", 0), bagUp("eq", 0, add("cookies", -1), add("bags")), say("bags")] },
      { main: [set("bags", 0), bagUp("eq", 0, takeBag, add("bags", "perBag")), say("bags")] },
      { main: [set("bags", 0), bagUp("eq", 0, takeBag, add("bags")), say("cookies")] },
    ],
  },
  {
    id: "div-2",
    title: { en: "Meet the ÷", zh: "認識 ÷" },
    story: {
      en: "This time Robo wants to know how many bags 🛍️ to get BEFORE packing. Taking away again and again is slow, but ÷ does it in ONE block: cookies ÷ how many in each bag = how many bags. Work it out, fill the bags, then say how many bags.",
      zh: "這次 Robo 想在動手「之前」，就先知道要拿幾個袋子 🛍️。一次一次扣太慢了，用 ÷ 一個方塊就算好：餅乾 ÷ 每袋幾片 = 可以裝幾袋。先算出來，再把袋子裝滿，最後說出有幾袋。",
    },
    hint: {
      en: "Put this at the top: 🧮 🛍️ set to 🍪 ÷ 🤏. 12 ÷ 3 asks: how many times can you take 3 away from 12? 4 times, so 4 bags!",
      zh: "最前面放：🧮 🛍️ 設為 🍪 餅乾 ÷ 🤏 每袋。12 ÷ 3 就是在問：12 片，一次拿走 3 片，可以拿幾次？4 次，所以是 4 袋！",
    },
    maps: [[">****   "], [">*****  "], [">**     "]],
    need: [3, 4, 7],
    blocks: ["move", "repeatVar", "put", "setVar", "sayVar", "calc"],
    ...BAGS,
    varStart: [{ cookies: 12, perBag: 3 }, { cookies: 20, perBag: 4 }, { cookies: 14, perBag: 7 }],
    expect: "wants",
    wants: [4, 5, 2],
    require: { calc: 1 },
    failureHints: {
      putNone: {
        en: "The 🛍️ box is still 0, so Robo did nothing. First work out how many bags: 🍪 ÷ 🤏.",
        zh: "先算出 🛍️ 袋數：🍪 餅乾 ÷ 🤏 每袋，Robo 才知道要裝幾袋。",
      },
      wall: {
        en: "Too many bags! Use ÷, and check which box is the number of cookies and which is one bag.",
        zh: "袋子沒有那麼多！檢查一下是不是用 ÷，還有「重複」用的是不是 🛍️ 袋數。",
      },
    },
    starter: { main: [times("bags", "move", put("perBag")), say("bags")] },
    solution: { main: [calc("bags", "cookies", "div", "perBag"), times("bags", "move", put("perBag")), say("bags")] },
    mistakes: [
      { main: [calc("bags", "cookies", "sub", "perBag"), times("bags", "move", put("perBag")), say("bags")] },
      { main: [calc("bags", "perBag", "div", "cookies"), times("bags", "move", put("perBag")), say("bags")] },
      { main: [calc("bags", "cookies", "div", "perBag"), times("perBag", "move", put("bags")), say("bags")] },
      { main: [set("bags", 4), times("bags", "move", put("perBag")), say("bags")] },
    ],
  },
  {
    id: "div-3",
    title: { en: "One for You, One for Me", zh: "一人一片輪流發" },
    story: {
      en: "Friends 🧒 are sitting in a circle, and everyone must get the SAME number of cookies 🍪. Someone told Robo to give 2 at a time, and it isn't always fair! Fix it so everyone gets the same, until all the cookies are gone.",
      zh: "朋友 🧒 圍成一圈，🍪 餅乾要全部發完，而且每個人都要「一樣多」。有人叫 Robo 一次發 2 片，結果有時候不公平！請把程式修好，讓每張地圖的朋友都拿到一樣多。",
    },
    hint: {
      en: "Give 1 to each friend, then go round again. Change BOTH blocks: put down 1, and 🍪 change by -1. That is sharing equally!",
      zh: "一人先發 1 片，發完一圈再發下一圈。兩個方塊都要改：放下 1、🍪 餅乾改變 -1。這就是「平分」！",
    },
    maps: [["  >*  ", "  *.  "], ["  >** ", "  **. "], ["  >*  ", "  **  "]],
    need: [3, 3, 4],
    hideNeed: true,
    blocks: ["move", "right", "untilCmp", "ifElse", "if", "put", "changeVar"],
    vars: ["cookies"],
    varStart: [{ cookies: 6 }, { cookies: 12 }, { cookies: 12 }],
    icon: "🧒",
    ...FILL,
    failureHints: {
      putMore: {
        en: "Not everyone got the same. Try giving fewer cookies at a time.",
        zh: "每個人拿到的不一樣多，不公平！一次少發一點試試看。",
      },
      putLess: {
        en: "Not everyone got the same. Try giving fewer cookies at a time.",
        zh: "每個人拿到的不一樣多，不公平！一次少發一點試試看。",
      },
      tooManySteps: {
        en: "The 🍪 box never reached exactly 0. Take away as many as Robo put down.",
        zh: "🍪 餅乾一直沒有剛好變成 0。放下幾片，餅乾就要少幾片。",
      },
    },
    starter: handOut(2),
    solution: handOut(1),
    mistakes: [handOut(2, -1), handOut(1, -2), handOut(3, -2)],
  },
  {
    id: "div-4",
    title: { en: "Check It with ×", zh: "乘回去檢查" },
    story: {
      en: "Robo shares 🍪 cookies equally: he works out 🤲 how many each kid 🧒 gets, then hands them out. Is it right? Put them back together with × and see: 🔎 should be the same as 🍪! Say 🤲, then say 🔎.",
      zh: "🍪 餅乾要平分。Robo 先算 🤲 每人幾片，再走過去發給小朋友 🧒。他算對了嗎？把大家手上的餅乾乘回去看看：🔎 要跟原來的 🍪 一樣多！先說出 🤲，再說出 🔎。",
    },
    hint: {
      en: "Look at the kids: everyone has 🤲 cookies, and there are 🧒 kids. After the loop add 🧮 🔎 set to 🤲 × 🧒, then say 🔎 at the end. 12 ÷ 4 = 3, and 3 × 4 = 12, so it is right!",
      zh: "看看小朋友手上：每人 🤲 片，有 🧒 個人。迴圈後面加上 🧮 🔎 設為 🤲 每人 × 🧒 小朋友，最後再說出 🔎。12 ÷ 4 = 3，3 × 4 = 12，變回 12 就對了！",
    },
    maps: [[">**.**G", "       "], [">**.***G", "        "], [">*..*.G", "       "]],
    need: [3, 8, 7],
    hideNeed: true,
    blocks: ["move", "until", "if", "put", "calc", "sayVar"],
    vars: ["cookies", "kids", "share", "check"],
    varStart: [{ cookies: 12, kids: 4 }, { cookies: 40, kids: 5 }, { cookies: 14, kids: 2 }],
    icon: "🧒",
    ...MEET,
    expect: "sequence",
    wants: [[3, 12], [8, 40], [7, 14]],
    require: { calc: 2 },
    mulOrder: [["share", "kids"]],
    failureHints: {
      wrongSay: {
        en: "Robo needs two answers: 🤲 how many each, then 🔎 the check. Is 🔎 the same as 🍪?",
        zh: "要說兩個數字：先說 🤲 每人幾片，再說 🔎 乘回去的結果。🔎 和 🍪 一樣多嗎？",
      },
      putMore: {
        en: "There are not that many cookies! To share equally, use ÷.",
        zh: "餅乾沒有那麼多！要平分，應該用 ÷。",
      },
      mulOrder: {
        en: "To check, multiply back: how many each kid gets first, then the number of kids.",
        zh: "檢查要乘回去：🤲 每人放前面，🧒 小朋友放後面。",
      },
    },
    starter: { main: [shareCookies, handShares, say("share")] },
    solution: { main: [shareCookies, handShares, multiplyBack, say("share"), say("check")] },
    mistakes: [
      { main: [calc("share", "cookies", "sub", "kids"), handShares, multiplyBack, say("share"), say("check")] },
      { main: [shareCookies, handShares, calc("check", "share", "add", "kids"), say("share"), say("check")] },
      { main: [shareCookies, handShares, calc("check", "cookies", "mul", 1), say("share"), say("check")] },
      { main: [shareCookies, handShares, multiplyBack, say("check"), say("share")] },
      { main: [shareCookies, walk(), multiplyBack, say("share"), say("check")] },
    ],
  },
  {
    id: "div-5",
    title: { en: "Not Enough for a Bag", zh: "不夠裝一袋" },
    story: {
      en: "Robo is packing cookies 🍪 again, 🤏 in every bag 🛍️. But this time they don't always come out even! Stop when there are too few cookies left for a whole bag. Say how many bags, then how many cookies are left.",
      zh: "Robo 又在裝餅乾 🍪，每個袋子要裝 🤏 每袋 那麼多片。可是這次不一定剛好裝完！剩下的不夠一整袋，就要停下來。先說裝了幾袋 🛍️，再說餅乾還剩幾片。",
    },
    hint: {
      en: "Don't wait for 0: the cookies may never be exactly 0. Stop when 🍪 < 🤏, because that is not enough for one more bag. Those cookies are the remainder.",
      zh: "不要等到 0，因為餅乾可能不會剛好變成 0。把停下來的條件改成 🍪 餅乾 < 🤏 每袋：不夠再裝一袋就停。最後剩下的那幾片，就叫做「餘數」。",
    },
    maps: [[">****   "], [">***    "], [">**     "]],
    need: [3, 5, 4],
    blocks: ["move", "untilCmp", "put", "setVar", "changeVar", "calc", "sayVar"],
    ...BAGS,
    varStart: [{ cookies: 14, perBag: 3 }, { cookies: 19, perBag: 5 }, { cookies: 8, perBag: 4 }],
    expect: "sequence",
    wants: [[4, 2], [3, 4], [2, 0]],
    failureHints: {
      wall: {
        en: "Robo wanted to fill one more bag, but there weren't enough cookies. When should it stop?",
        zh: "Robo 還想再裝一袋，可是餅乾不夠了！想想看，剩下多少的時候就該停？",
      },
      putNone: {
        en: "Robo stopped too early: there were still enough cookies for one more bag.",
        zh: "Robo 太早停了，剩下的餅乾還夠再裝一袋喔。",
      },
    },
    starter: { main: [set("bags", 0), bagUp("eq", 0, takeBag, add("bags")), say("bags"), say("cookies")] },
    solution: { main: [set("bags", 0), bagUp("lt", "perBag", takeBag, add("bags")), say("bags"), say("cookies")] },
    mistakes: [
      { main: [set("bags", 0), bagUp("le", "perBag", takeBag, add("bags")), say("bags"), say("cookies")] },
      { main: [set("bags", 0), bagUp("lt", 3, takeBag, add("bags")), say("bags"), say("cookies")] },
      { main: [set("bags", 0), bagUp("lt", "perBag", takeBag, add("bags")), say("cookies"), say("bags")] },
    ],
  },
];
