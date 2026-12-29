// The rules the engine checks against: arithmetic, comparisons, right answers, and the goals of missions
// where Robo fills places (📥 put down) or must write × with the group size first.
export const COMPARE = {
  eq: (a, b) => a === b, ne: (a, b) => a !== b, gt: (a, b) => a > b,
  lt: (a, b) => a < b, ge: (a, b) => a >= b, le: (a, b) => a <= b,
};
export const ARITH = { add: (a, b) => a + b, sub: (a, b) => a - b, mul: (a, b) => a * b, div: (a, b) => Math.floor(a / b), mod: (a, b) => a % b };

// A value that is the same on every map, or one value per map.
export const pickFor = (value, index) => (Array.isArray(value) ? value[index] : value);

export const EXPECT = {
  gems: (s) => s.picked.size,
  steps: (s) => s.moves,
  turns: (s) => s.turns,
  battery: (s, level) => level.battery - s.moves,
  points: (s, level) => s.picked.size * level.points,
  value: (s, level) => level.value,
  // Part 3: the right answer is listed per map (a number or a list).
  wants: (s, level, index) => level.wants[index],
  // Everything Robo said, in order (e.g. [steps, gems]).
  sequence: (s, level, index) => level.wants[index],
};

// mission.need: how many must be put down in every place on the map (its items). Returns the first problem, or null.
// put: { "x,y": how many Robo put there }.
export function checkPlaces(places, put, need) {
  if (need == null) return null;
  for (const place of places) {
    const got = put[place] ?? 0;
    if (got !== need) return got === 0 ? "putNone" : got < need ? "putLess" : "putMore";
  }
  return null;
}

// mission.mulOrder: pairs [each, groups] that must be written in that order, because 3 × 4 and 4 × 3 give
// the same number but tell different stories.
export function mulOrderOk(program, pairs = []) {
  const written = [];
  const visit = (nodes) => nodes.forEach((node) => {
    if (node.op === "calc" && node.calc === "mul") written.push(`${node.a}×${node.b}`);
    visit(node.do ?? []);
    visit(node.else ?? []);
  });
  visit(program.main);
  return pairs.every(([each, groups]) => written.includes(`${each}×${groups}`));
}
