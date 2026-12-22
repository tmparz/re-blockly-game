// Quest Lab navigation: unit tabs (one course part at a time), mission dots and map tabs.
import { missionIndex, missionNumber } from "./missions/index.js";
import { pick, t } from "./i18n.js";

const button = (className, onClick) => {
  const el = document.createElement("button");
  el.type = "button";
  el.className = className;
  el.addEventListener("click", onClick);
  return el;
};
const starsOf = (missions, stars) => missions.filter((m) => !m.extra).reduce((sum, m) => sum + (stars[m.id] ?? 0), 0);

// The dark button switches between Part 2 and Part 3.
export function renderUnitTabs(root, { units, current, stars, onSelect }) {
  root.innerHTML = "";
  const part = units[current].part;
  const other = part === 2 ? 3 : 2;
  const toggle = button("unit-tab part-switch", () => onSelect(units.findIndex((unit) => unit.part === other), 0));
  toggle.textContent = t(`part${part}`);
  toggle.title = t("switchPart", { name: t(`part${other}`) });
  root.append(toggle);
  units.forEach((unit, index) => {
    if (unit.part !== part) return;
    const tab = button("unit-tab", () => onSelect(index, 0));
    tab.setAttribute("aria-pressed", String(index === current));
    tab.innerHTML = `<span class="unit-icon">${unit.icon}</span><span class="unit-text"><strong class="full"></strong><strong class="short"></strong><small><span class="concept"></span><span class="score"></span></small></span>`;
    tab.querySelector(".full").textContent = pick(unit.title);
    tab.querySelector(".short").textContent = pick(unit.short);
    tab.querySelector(".concept").textContent = `${pick(unit.concept)} · `;
    tab.querySelector(".score").textContent = `⭐ ${starsOf(unit.missions, stars)}/${unit.missions.filter((m) => !m.extra).length * 3}`;
    tab.title = `${pick(unit.title)} · ${pick(unit.concept)} · ⭐ ${starsOf(unit.missions, stars)}/${unit.missions.filter((m) => !m.extra).length * 3}`;
    root.append(tab);
  });
  watchUnitTabs(root);
}

// Pick the most text that still fits inside every tab: first in the top row, then on a row of its own,
// then shorter names, then icons only; as a last resort the row scrolls. Nothing may spill out of a tab.
const FITS = [["inline", 0], ["inline", 1], ["row", 0], ["row", 1], ["row", 2], ["row", 3], ["row", 4]];
const spills = (el) => el.offsetParent !== null && el.scrollWidth > el.clientWidth + 1;
function fitUnitTabs(root) {
  const bar = root.closest(".topbar");
  const tabs = [...root.querySelectorAll(".unit-tab:not(.part-switch)")];
  const fits = () => !spills(root) && tabs.every((tab) => ![tab, ...tab.querySelectorAll("strong, small")].some(spills));
  const ok = FITS.some(([place, level]) => {
    bar?.classList.toggle("tabs-row", place === "row");
    root.dataset.fit = level;
    return fits();
  });
  if (!ok) root.dataset.fit = "scroll";
}
function watchUnitTabs(root) {
  fitUnitTabs(root);
  if (root.dataset.watched) return;
  root.dataset.watched = "1";
  let width = 0;
  new ResizeObserver(() => {
    if (root.closest(".topbar").clientWidth === width) return;
    width = root.closest(".topbar").clientWidth;
    fitUnitTabs(root);
  }).observe(root.closest(".topbar"));
  document.fonts?.ready.then(() => fitUnitTabs(root));
}

// 🔮 predict missions get a crystal-ball dot and no number.
export function renderMissionDots(root, { unit, current, stars, onSelect }) {
  root.innerHTML = "";
  unit.missions.forEach((mission, index) => {
    const number = missionNumber(unit, index);
    const dot = button(`mission-dot${number === null ? " predict" : ""}`, () => onSelect(index));
    dot.dataset.stars = stars[mission.id] ?? 0;
    dot.setAttribute("aria-pressed", String(index === current));
    dot.setAttribute("aria-label", `${number === null ? t("predictKicker") : t("mission", { n: number })}: ${pick(mission.title)}`);
    dot.textContent = mission.dot ?? (number === null ? "🔮" : number);
    root.append(dot);
  });
  // Keep the current mission visible in the scrolling row.
  requestAnimationFrame(() => root.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" }));
}

export function renderMapTabs(root, { count, current, results, onSelect }) {
  root.hidden = count < 2;
  root.innerHTML = "";
  for (let index = 0; index < count; index += 1) {
    const tab = button("map-tab", () => onSelect(index));
    const outcome = results?.[index];
    tab.dataset.outcome = outcome ? (outcome.ok ? "pass" : "fail") : "";
    tab.innerHTML = `<span class="full">${t("map")}</span>${index + 1}${outcome ? (outcome.ok ? " ✓" : " ✗") : ""}`;
    tab.setAttribute("aria-pressed", String(index === current));
    root.append(tab);
  }
}

// Which mission opens first: the ?unit=&m= link, else the last mission played in that unit.
export function initialSelection(units, progress) {
  const params = new URLSearchParams(location.search);
  const rawUnit = params.get("unit") ?? progress.last?.unit;
  const unitId = rawUnit === "fngym" ? "functions" : rawUnit; // Function Gym was merged into Function Factory.
  const unitIndex = Math.max(0, units.findIndex((unit) => unit.id === unitId));
  const fromUrl = missionIndex(units[unitIndex], params.get("m"));
  const fromLast = progress.last?.unit === units[unitIndex].id ? progress.last.mission : 0;
  const index = fromUrl >= 0 ? fromUrl : fromLast;
  return [unitIndex, Math.min(index, units[unitIndex].missions.length - 1)];
}
