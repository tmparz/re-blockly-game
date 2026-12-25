// The Counting Robots learning path: one new idea about variables per mission, in this order.
// Each entry: [mission id, tier, lesson shown to students as "🎯 ..."].
export const COUNTING_PATH = [
  // 🟢 What is a variable?
  ["var-1", "easy", { en: "A variable is a box that remembers one number.", zh: "變數就像一個盒子，可以記住一個數字。" }],
  ["var-2", "easy", { en: "\"change\" adds to the number in the box.", zh: "「改變」會在盒子裡的數字上加。" }],
  ["var-3", "easy", { en: "\"set\" replaces the number; \"change\" adds to it.", zh: "「設為」是換掉數字，「改變」是加上去。" }],
  ["count-1", "easy", { en: "Say the answer once, after the counting is done.", zh: "數完之後，再說一次答案。" }],
  ["count-2", "easy", { en: "Inside a loop, add 1 every time it happens.", zh: "在迴圈裡，每發生一次就加 1。" }],
  ["count-3", "easy", { en: "Always set the starting number first.", zh: "一定要先設定起始數字。" }],
  // 🟡 Put the blocks in the right place
  ["var-4", "medium", { en: "Set the counter BEFORE the loop, not inside it.", zh: "計數器要在迴圈「之前」設定，不是在裡面。" }],
  ["var-5", "medium", { en: "Put \"change\" inside \"if\" to count only some things.", zh: "把「改變」放進「如果」裡，就只數某些東西。" }],
  ["count-4", "medium", { en: "One program, different answers on different maps.", zh: "同一個程式，在不同地圖說出不同答案。" }],
  ["count-5", "medium", { en: "You can count anything: steps, not just gems.", zh: "什麼都能數：步數也可以，不只寶石。" }],
  ["var-6", "medium", { en: "A variable can grow by more than 1.", zh: "變數一次可以加不只 1。" }],
  ["count-6", "medium", { en: "Start high and change by -1 to count down.", zh: "從大的數字開始，改變 -1 就是倒數。" }],
  ["var-7", "medium", { en: "The counter tells the loop when to stop.", zh: "計數器數到幾，迴圈就停在那裡。" }],
  ["life-2", "medium", { en: "The question decides the start: Robo counts too, so start at 1.", zh: "題目決定起始數字：Robo 自己也算，所以從 1 開始。" }],
  ["count-7", "medium", { en: "Stop when you have enough, even if more are left.", zh: "數到夠了就停，就算後面還有。" }],
  // 🔴 Variables working with loops, ifs and functions
  ["var-8", "hard", { en: "Count down, and stop when you reach 0.", zh: "從大的數字倒數，數到 0 就停。" }],
  ["life-3", "hard", { en: "Say inside the loop, right after \"change\", to count out loud.", zh: "把「說出」放進迴圈、緊接在「改變」後面，就能邊數邊說。" }],
  ["life-1", "hard", { en: "Jump by 2 to share: the number of jumps is the number of friends.", zh: "一次跳 2 來分：跳了幾次，就是分給幾個人。" }],
  ["count-8", "hard", { en: "Count something that happens in \"else\".", zh: "數「否則」裡發生的事。" }],
  ["var-9", "hard", { en: "Choose exactly where \"change\" goes.", zh: "仔細決定「改變」要放在哪裡。" }],
  ["var-10", "hard", { en: "A function can count, too.", zh: "函式也可以幫忙數。" }],
  // ⭐ Everyday challenges: deeper ideas, one at a time
  ["life-4", "challenge", { en: "One counter can go up AND down: + to earn, - to spend.", zh: "同一個計數器可以加也可以減：賺錢用 +，花錢用 -。" }],
  ["life-5", "challenge", { en: "Say, then set back to 0, to count each group by itself.", zh: "先說出，再設回 0，就能一組一組分開數。" }],
  ["life-6", "challenge", { en: "Count now, use the number later: it tells a loop how far to go.", zh: "現在數好，等一下再用：數字告訴迴圈要走多遠。" }],
  ["count-9", "challenge", { en: "Count while finding your way through a maze.", zh: "一邊走迷宮，一邊數。" }],
  ["var-11", "challenge", { en: "Functions, mazes and points together.", zh: "函式、迷宮和積分一起用。" }],
  ["life-7", "challenge", { en: "Use everything together.", zh: "全部學到的一起用。" }],
  // 🟢→⭐ again: two boxes, then three, then everyday arithmetic (grade 3–4 math)
  ["two-1", "easy", { en: "Two things to count? Use two boxes, one for each.", zh: "要數兩種東西，就用兩個盒子，一種一個。" }],
  ["two-2", "easy", { en: "One thing can change two boxes at once.", zh: "一件事可以同時改變兩個盒子。" }],
  ["two-3", "medium", { en: "Add a whole box to another box: adding the same amount again and again.", zh: "把一個盒子加到另一個盒子：每次都加一樣多。" }],
  ["two-4", "medium", { en: "× is a fast way to add the same number many times.", zh: "× 是「一直加同一個數」的快速寫法。" }],
  ["two-5", "medium", { en: "÷ shares equally.", zh: "÷ 就是平分。" }],
  ["three-1", "hard", { en: "A third box can hold an answer made from two other boxes.", zh: "第三個盒子可以放「用另外兩個盒子算出來」的答案。" }],
  ["three-2", "hard", { en: "Two-step problems: work out one box, then use it for the next.", zh: "兩步驟問題：先算出一個盒子，再拿它算下一步。" }],
  ["three-3", "hard", { en: "÷ gives the teams, the remainder gives who is left.", zh: "÷ 算出幾組，餘數就是剩下的人。" }],
  ["three-4", "challenge", { en: "Trees at both ends: steps ÷ gap, plus 1.", zh: "頭尾都種：步數 ÷ 間隔，再加 1。" }],
  ["three-5", "challenge", { en: "Multiply first, then add: 2 × chickens + 4 × rabbits.", zh: "先乘再加：2 × 雞 + 4 × 兔子。" }],
  // 🟢→🟡 What × means: how many in each, times how many of them
  ["times-1", "easy", { en: "Equal groups: add the whole group, once for each one.", zh: "每盤一樣多：有幾盤，就把「每盤」加幾次。" }],
  ["times-2", "easy", { en: "Adding the same number many times: one too few or too many and it's wrong.", zh: "同一個數加很多次，少加或多加一次都不行。" }],
  ["times-3", "medium", { en: "How many in each × how many groups. It still works when the number of groups changes.", zh: "每份 × 幾份：份數會變，乘法也跟得上。" }],
];
