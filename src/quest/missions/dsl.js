// Short helpers for writing mission programs in the compact DSL (see program.js).
export const set = (v, value) => ({ op: "setVar", var: v, value });
export const add = (v, value = 1) => ({ op: "changeVar", var: v, value });
export const say = (v) => ({ op: "sayVar", var: v });
export const calc = (v, a, op, b, mode = "set") => ({ op: "calc", var: v, mode, a, calc: op, b });
export const walk = (...body) => ({ until: true, do: ["move", ...body] });
export const times = (n, ...body) => ({ op: "repeatVar", times: n, do: body });
export const put = (value) => ({ op: "put", value });
export const untilCmp = (v, cmp, value, ...body) => ({ op: "untilCmp", var: v, cmp, value, do: body });
// Robo has places to fill and no flag to reach; the board shows how many are in each place.
export const FILL = { win: { goal: false, collect: false }, itemVerb: "meet" };
export const MEET = { win: { collect: false }, itemVerb: "meet" };
