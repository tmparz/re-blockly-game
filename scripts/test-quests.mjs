// Validates Quest Lab missions: solutions pass on every map, starters fail, text is bilingual.
import { UNITS, ALL_MISSIONS } from "../src/quest/missions/index.js";
import { evaluate, parseMap } from "../src/quest/engine.js";
import { countBlocks, parseProgram, programFromState, stateFromDsl, usage } from "../src/quest/program.js";

const errors = [];
const fail = (mission, message) => errors.push(`${mission.id}: ${message}`);
const ids = new Set();

for (const mission of ALL_MISSIONS) {
  if (ids.has(mission.id)) fail(mission, "duplicate id");
  ids.add(mission.id);

  for (const field of ["title", "story", "hint"]) {
    if (!mission[field]?.en?.trim() || !mission[field]?.zh?.trim()) fail(mission, `${field} needs en + zh`);
  }
  if (mission.mode === "predict") continue; // 🔮 checked in test-predict.mjs

  mission.maps.forEach((rows, index) => {
    const map = parseMap(rows);
    const needsGoal = mission.win?.exactGems == null;
    if (needsGoal && !map.goal) fail(mission, `map ${index + 1} has no goal`);
  });

  const solution = parseProgram(mission.solution);
  const used = usage(solution);
  for (const op of Object.keys(used)) {
    if (used[op] && op !== "def" && !mission.blocks.includes(op)) fail(mission, `solution uses "${op}" not in palette`);
  }
  if (used.def && !mission.blocks.includes("def")) fail(mission, "solution defines a function without def block");
  for (const name of Object.keys(solution.defs)) {
    if (!mission.functions?.includes(name)) fail(mission, `function "${name}" not listed`);
  }

  // Every variable or special value the solution uses must be offered in this mission's dropdowns.
  const offered = new Set([...(mission.vars ?? ["counter"]), ...(mission.tokens ?? []), "c"]);
  const minus = new Set((mission.minus ?? []).map((name) => `-${name}`));
  const visit = (nodes) => nodes.forEach((node) => {
    for (const prop of ["var", "value", "n"]) {
      const ok = offered.has(node[prop]) || (node.op === "changeVar" && prop === "value" && minus.has(node[prop]));
      if (typeof node[prop] === "string" && !ok) fail(mission, `uses "${node[prop]}" but its dropdowns do not offer it`);
    }
    // Typed numbers must be ones the dropdowns list, or Blockly would drop them.
    const outOfRange = (n, low, high) => typeof n === "number" && (n < low || n > high || !Number.isInteger(n));
    if (["setVar", "ifCmp", "ifElseCmp", "untilCmp", "addList", "report"].includes(node.op) && outOfRange(node.value, 0, 10)) fail(mission, `${node.op} uses ${node.value}, not in the 0–10 dropdown`);
    if (node.op === "changeVar" && typeof node.value === "number" && ![1, -1, 2, -2].includes(node.value)) fail(mission, `changeVar uses ${node.value}`);
    if (node.op === "repeat" && outOfRange(node.n, 2, 10)) fail(mission, `repeat uses ${node.n}`);
    visit(node.do ?? []);
    visit(node.else ?? []);
  });
  visit(solution.main);
  Object.values(solution.defs).forEach(visit);
  if (mission.lists && mission.lists.length !== mission.maps.length) fail(mission, "needs one list per map");
  if (mission.wants && mission.wants.length !== mission.maps.length) fail(mission, "needs one answer per map");

  // Round-trip through Blockly JSON so the browser path is covered too.
  const roundTrip = programFromState(stateFromDsl(mission.solution));
  const result = evaluate(roundTrip, mission);
  if (!result.ok) {
    const where = result.failedIndex != null ? ` on map ${result.failedIndex + 1}` : "";
    fail(mission, `solution failed: ${result.reason}${where}`);
  } else if (result.stars !== 3) fail(mission, `solution earns ${result.stars} stars`);

  if (mission.starter) {
    const starter = evaluate(programFromState(stateFromDsl(mission.starter)), mission);
    if (starter.ok) fail(mission, "starter program already passes");
  }
  if (mission.maxBlocks < countBlocks(solution)) fail(mission, "maxBlocks is below solution size");
}

if (errors.length) {
  console.error(errors.map((line) => `✗ ${line}`).join("\n"));
  process.exitCode = 1;
} else {
  const summary = UNITS.map((unit) => `${unit.id} ${unit.missions.length}`).join(", ");
  console.log(`Validated ${ALL_MISSIONS.length} Quest Lab missions (${summary}).`);
}
