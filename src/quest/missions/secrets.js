// Part 4 Unit 4 · Secret Messages: letters as numbers (A = 1), shift codes with a 🔑 key, guessing a lock code,
// why longer codes are safer, and keeping personal information private (CSTA 1B-NI-05, 1B-AP-10).
const set = (v, value) => ({ op: "setVar", var: v, value });
const add = (v, value = 1) => ({ op: "changeVar", var: v, value });
const say = (v) => ({ op: "sayVar", var: v });
const forEach = (body) => ({ op: "forEach", do: body });
const until = (v, value, body) => ({ op: "untilCmp", var: v, cmp: "eq", value, do: body });
const LETTERS = { letters: true };
const hall = (list) => [`>${".".repeat(list.length - 1)}G`];
// Walk past every coded letter: read it into 🔤, change it, say it.
const read = (...change) => forEach(["move", set("letter", "item"), ...change, say("letter")]);
const BLOCKS = ["move", "forEach", "setVar", "changeVar", "sayVar"];
const HI = [8, 9];
const CAT = [3, 1, 20];
const shift = (list, by) => list.map((n) => n + by);
const lock = [set("guess", 0), set("tries", 1), until("guess", "secret", [add("guess"), add("tries")]), say("tries")];
const dials = [set("tries", 0), set("dialA", 0), until("dialA", "dial", [add("dialA"), set("dialB", 0), until("dialB", "dial", [add("dialB"), add("tries")])]), say("tries")];

export const secrets = [
  {
    id: "sm-1",
    title: { en: "Letters Are Numbers", zh: "字母就是數字" },
    story: {
      en: "In our secret code, A = 1, B = 2, C = 3 … Z = 26. Walk past each number, put it in 🔤 letter and say it. Watch the bubble turn numbers into letters!",
      zh: "在我們的密碼裡，A = 1、B = 2、C = 3 …… Z = 26。走過每個數字，把它放進 🔤 字母再說出來。看對話框把數字變成字母！",
    },
    hint: { en: "For each item (move, set 🔤 letter to 📦 item, say 🔤 letter).", zh: "對每個項目（前進，🔤 字母 設為 📦 項目，說出 🔤 字母）。" },
    maps: [hall(HI), hall(CAT)],
    lists: [HI, CAT],
    blocks: BLOCKS,
    vars: ["letter"],
    tokens: ["item"],
    look: LETTERS,
    expect: "sequence",
    wants: [HI, CAT],
    starter: { main: [forEach(["move"])] },
    solution: { main: [read()] },
  },
  {
    id: "sm-2",
    title: { en: "One Step Back", zh: "往回一步" },
    story: {
      en: "This message was hidden by adding 1 to every letter (A became B). Undo it: take 1 away from each letter before Robo says it.",
      zh: "這則訊息把每個字母都加了 1（A 變成 B）。把它還原：Robo 說出每個字母之前，先減 1。",
    },
    hint: { en: "For each item (move, 🔤 letter = 📦 item, 🔤 letter −1, say 🔤 letter).", zh: "對每個項目（前進，🔤 字母 = 📦 項目，🔤 字母 −1，說出 🔤 字母）。" },
    maps: [hall(shift(HI, 1)), hall([5, 16, 8])],
    lists: [shift(HI, 1), [5, 16, 8]],
    blocks: BLOCKS,
    vars: ["letter"],
    tokens: ["item"],
    look: LETTERS,
    expect: "sequence",
    wants: [HI, [4, 15, 7]],
    starter: { main: [read()] },
    solution: { main: [read(add("letter", -1))] },
  },
  {
    id: "sm-3",
    title: { en: "Use the Key", zh: "用密鑰解碼" },
    story: {
      en: "Each message has its own 🔑 key: every letter was moved forward by the 🔑 key. Take the 🔑 key away from each letter to read it.",
      zh: "每則訊息都有自己的 🔑 密鑰：每個字母都往後移了 🔑 密鑰 那麼多格。每個字母減掉 🔑 密鑰，就能讀出來。",
    },
    hint: { en: "Change 🔤 letter by − 🔑 key.", zh: "🔤 字母 改變 − 🔑 密鑰。" },
    maps: [hall(shift(HI, 2)), hall(shift(CAT, 3))],
    lists: [shift(HI, 2), shift(CAT, 3)],
    varStart: [{ key: 2 }, { key: 3 }],
    blocks: BLOCKS,
    vars: ["letter", "key"],
    tokens: ["item"],
    minus: ["key"],
    look: LETTERS,
    expect: "sequence",
    wants: [HI, CAT],
    starter: { main: [read(add("letter", -1))] },
    solution: { main: [read(add("letter", "-key"))] },
  },
  {
    id: "sm-4",
    title: { en: "Write a Secret", zh: "寫一則密碼" },
    story: {
      en: "Now YOU hide a message! Move every letter forward by the 🔑 key, so only a friend who knows the key can read it.",
      zh: "換你藏訊息了！把每個字母往後移 🔑 密鑰 那麼多格，只有知道密鑰的朋友才讀得懂。",
    },
    hint: { en: "Change 🔤 letter by + 🔑 key.", zh: "🔤 字母 改變 + 🔑 密鑰。" },
    maps: [hall([19, 21, 14]), hall([6, 21, 14])],
    lists: [[19, 21, 14], [6, 21, 14]],
    varStart: [{ key: 2 }, { key: 3 }],
    blocks: BLOCKS,
    vars: ["letter", "key"],
    tokens: ["item"],
    minus: ["key"],
    look: LETTERS,
    expect: "sequence",
    wants: [[21, 23, 16], [9, 24, 17]],
    starter: { main: [read()] },
    solution: { main: [read(add("letter", "key"))] },
  },
  {
    id: "sm-5",
    title: { en: "Scrambled Again", zh: "越解越亂" },
    story: {
      en: "🐞 Robo tries to read the secret, but the words get even stranger! It moves the letters the wrong way. Find the bug.",
      zh: "🐞 Robo 想讀出密碼，結果字變得更奇怪了！它把字母往錯的方向移。找出蟲在哪裡。",
    },
    hint: { en: "To undo \"+ 🔑 key\" you need \"− 🔑 key\".", zh: "要還原「+ 🔑 密鑰」，就要用「− 🔑 密鑰」。" },
    maps: [hall([10, 7, 14, 14, 17]), hall([26, 6, 20])],
    lists: [[10, 7, 14, 14, 17], [26, 6, 20]],
    varStart: [{ key: 2 }, { key: 1 }],
    blocks: BLOCKS,
    vars: ["letter", "key"],
    tokens: ["item"],
    minus: ["key"],
    look: LETTERS,
    expect: "sequence",
    wants: [[8, 5, 12, 12, 15], [25, 5, 19]],
    starter: { main: [read(add("letter", "key"))] },
    solution: { main: [read(add("letter", "-key"))] },
  },
  {
    id: "sm-6",
    title: { en: "Crack the Lock", zh: "破解密碼鎖" },
    story: {
      en: "A lock has a 🔒 secret number. Robo's 🤔 guess starts at 0, then 1, 2, 3 … until the lock opens. Count every try in 🔁 tries, including the one that opens it.",
      zh: "密碼鎖有一個 🔒 密碼。Robo 的 🤔 猜的數 從 0 開始，再試 1、2、3 …… 直到鎖打開。每試一次，🔁 試的次數 就 +1，打開的那一次也算。",
    },
    hint: { en: "🤔 guess = 0 and 🔁 tries = 1, because trying 0 is already one try → repeat until 🤔 guess = 🔒 secret (🤔 guess +1, 🔁 tries +1) → say 🔁 tries.", zh: "🤔 猜的數 = 0，🔁 試的次數 = 1，因為試 0 已經算一次 → 重複直到 🤔 猜的數 = 🔒 密碼（🤔 猜的數 +1，🔁 試的次數 +1）→ 說出 🔁 試的次數。" },
    maps: [[">G"], [">G"], [">G"]],
    varStart: [{ secret: 3 }, { secret: 7 }, { secret: 0 }],
    blocks: ["move", "setVar", "changeVar", "sayVar", "untilCmp"],
    vars: ["guess", "tries", "secret"],
    expect: "wants",
    wants: [4, 8, 1],
    starter: { main: ["move", set("guess", 0), set("tries", 1), say("tries")] },
    solution: { main: ["move", ...lock] },
  },
  {
    id: "sm-7",
    title: { en: "Two Dials", zh: "兩個轉盤" },
    story: {
      en: "This lock has TWO dials, 🅰️ dial A and 🅱️ dial B. Each one goes from 1 to 🎚️ dial size. For every number on dial A, Robo tries every number on dial B. How many 🔁 tries is that?",
      zh: "這個鎖有「兩個」轉盤：🅰️ 轉盤 A 和 🅱️ 轉盤 B，每個都從 1 轉到 🎚️ 轉盤大小。轉盤 A 的每一個數字，Robo 都要把轉盤 B 的每個數字試一遍。總共要試幾次（🔁 試的次數）？",
    },
    hint: { en: "Put a loop inside a loop: until 🅰️ dial A = 🎚️ dial size (🅰️ dial A +1, 🅱️ dial B = 0, until 🅱️ dial B = 🎚️ dial size (🅱️ dial B +1, 🔁 tries +1)).", zh: "迴圈裡面再放一個迴圈：直到 🅰️ 轉盤 A = 🎚️ 轉盤大小（🅰️ 轉盤 A +1，🅱️ 轉盤 B = 0，直到 🅱️ 轉盤 B = 🎚️ 轉盤大小（🅱️ 轉盤 B +1，🔁 試的次數 +1））。" },
    maps: [[">G"], [">G"], [">G"]],
    varStart: [{ dial: 2 }, { dial: 3 }, { dial: 4 }],
    blocks: ["move", "setVar", "changeVar", "sayVar", "untilCmp"],
    vars: ["tries", "dialA", "dialB", "dial"],
    expect: "wants",
    wants: [4, 9, 16],
    starter: { main: ["move", set("tries", 0), set("dialA", 0), until("dialA", "dial", [add("dialA"), add("tries")]), say("tries")] },
    solution: { main: ["move", ...dials] },
  },
  {
    id: "sm-8",
    title: { en: "Keep It Private", zh: "保護個人資料" },
    story: {
      en: "⭐ Boss: a new game asks for 4 things: 1 🎨 favorite color, 2 ⚽ favorite sport, 3 🏠 home address, 4 🔑 password. Robo only shares the safe ones (less than 3) and keeps the rest private.",
      zh: "⭐ 魔王關：新遊戲要你填 4 種資料：1 🎨 最喜歡的顏色、2 ⚽ 最喜歡的運動、3 🏠 家裡地址、4 🔑 密碼。Robo 只分享安全的（小於 3），其他的都保密。",
    },
    hint: { en: "For each item: if 📦 item < 3 → set 📝 to 📦 item, say 📝.", zh: "對每個項目：如果 📦 項目 < 3 → 📝 設為 📦 項目，說出 📝。" },
    maps: [[">G"], [">G"], [">G"]],
    lists: [[1, 3, 2, 4], [4, 2, 3], [3, 1, 4, 1]],
    blocks: ["move", "forEach", "ifCmp", "setVar", "sayVar"],
    vars: ["answer"],
    tokens: ["item"],
    look: { icons: { 1: "🎨", 2: "⚽", 3: "🏠", 4: "🔑" } },
    expect: "sequence",
    wants: [[1, 2], [2], [1, 1]],
    starter: { main: ["move", forEach([set("answer", "item"), say("answer")])] },
    solution: { main: ["move", forEach([{ op: "ifCmp", var: "item", cmp: "lt", value: 3, do: [set("answer", "item"), say("answer")] }])] },
  },
];

export const SECRETS_PATH = [
  ["sm-1", "easy", { en: "A code can turn letters into numbers.", zh: "密碼可以把字母變成數字。" }],
  ["sm-2", "easy", { en: "To decode, do the opposite of the code.", zh: "解碼就是把編碼反過來做。" }],
  ["sm-3", "medium", { en: "A key tells you how far each letter moved.", zh: "密鑰告訴你每個字母移了幾格。" }],
  ["sm-4", "medium", { en: "Encode with + key, decode with − key.", zh: "編碼 + 密鑰，解碼 − 密鑰。" }],
  ["sm-5", "medium", { en: "Check which way the letters move.", zh: "檢查字母往哪個方向移。" }],
  ["sm-6", "hard", { en: "Guessing every number takes many tries.", zh: "一個一個猜，要試很多次。" }],
  ["sm-7", "hard", { en: "One more dial multiplies the tries, so longer codes are safer.", zh: "多一個轉盤，次數會變成好幾倍，所以越長的密碼越安全。" }],
  ["sm-8", "hard", { en: "Never share your address or password online.", zh: "不要在網路上分享地址或密碼。" }],
];
