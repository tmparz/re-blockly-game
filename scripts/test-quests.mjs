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
    const needsGoal = mission.win?.exactGems == null && mission.win?.goal !== false;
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
  const visit = (nodes) => nodes.forEach((node) => {
    for (const prop of node.op === "calc" ? ["var", "a", "b"] : ["var", "value", "n", "times"]) {
      if (typeof node[prop] === "string" && !offered.has(node[prop])) fail(mission, `uses "${node[prop]}" but its dropdowns do not offer it`);
    }
    visit(node.do ?? []);
    visit(node.else ?? []);
  });
  visit(solution.main);
  Object.values(solution.defs).forEach(visit);
  if (mission.need && mission.need.length !== mission.maps.length) fail(mission, "needs one amount to put down per map");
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

  // "change counter" amounts must be in this mission's dropdown; listed mistakes must not pass.
  const changes = mission.changes ?? [1, -1, 2];
  const visitChange = (nodes) => nodes.forEach((node) => {
    if (node.op === "change" && !changes.includes(node.n)) fail(mission, `change by ${node.n} is not in its dropdown`);
    visitChange(node.do ?? []);
    visitChange(node.else ?? []);
  });
  visitChange(solution.main);
  Object.values(solution.defs).forEach(visitChange);
  (mission.mistakes ?? []).forEach((wrong, index) => {
    if (evaluate(programFromState(stateFromDsl(wrong)), mission).ok) fail(mission, `mistake ${index + 1} passes`);
  });

  // Counting Robots: the solution without its "set counter" blocks must fail with counterNotSet.
  if (mission.unit === "counting" && used.change) {
    if (!mission.mustSetCounter) fail(mission, "counting mission must set mustSetCounter");
    const dropSet = (nodes) => nodes.filter((node) => node.op !== "set")
      .map((node) => ({ ...node, ...(node.do && { do: dropSet(node.do) }), ...(node.else && { else: dropSet(node.else) }) }));
    const noSet = { main: dropSet(solution.main), defs: Object.fromEntries(Object.entries(solution.defs).map(([name, body]) => [name, dropSet(body)])) };
    const unset = evaluate(noSet, mission);
    // "repeat until counter = 0" with an unset counter may skip the loop, so it fails before any "change".
    const want = used.untilCount ? !unset.ok : unset.reason === "counterNotSet";
    if (!want) fail(mission, `solution without "set counter" should fail with counterNotSet, got ${unset.reason}`);
  }
}

if (errors.length) {
  console.error(errors.map((line) => `✗ ${line}`).join("\n"));
  process.exitCode = 1;
} else {
  const summary = UNITS.map((unit) => `${unit.id} ${unit.missions.length}`).join(", ");
  console.log(`Validated ${ALL_MISSIONS.length} Quest Lab missions (${summary}).`);
}
