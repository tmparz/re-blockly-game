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

// The dark button moves on to the next course part (2 → 3 → 4 → 2).
export function renderUnitTabs(root, { units, current, stars, onSelect }) {
  root.innerHTML = "";
  const part = units[current].part;
  const parts = [...new Set(units.map((unit) => unit.part))];
  const other = parts[(parts.indexOf(part) + 1) % parts.length];
  const toggle = button("unit-tab part-switch", () => onSelect(units.findIndex((unit) => unit.part === other), 0));
  toggle.textContent = t(`part${part}`);
  toggle.title = t("switchPart", { name: t(`part${other}`) });
  root.append(toggle);
  units.forEach((unit, index) => {
    if (unit.part !== part) return;
    const tab = button("unit-tab", () => onSelect(index, 0));
    tab.setAttribute("aria-pressed", String(index === current));
    tab.innerHTML = `<span class="unit-icon">${unit.icon}</span><span><strong class="full"></strong><strong class="short"></strong><small><span class="concept"></span><span class="tab-stars"></span></small></span>`;
    tab.querySelector(".full").textContent = pick(unit.title);
    tab.querySelector(".short").textContent = pick(unit.short);
    // A long topic name is shortened with "…"; the stars always stay visible.
    tab.querySelector(".concept").textContent = pick(unit.concept);
    tab.querySelector(".tab-stars").textContent = `· ⭐ ${starsOf(unit.missions, stars)}/${unit.missions.filter((m) => !m.extra).length * 3}`;
    tab.title = `${pick(unit.title)} · ${pick(unit.concept)}`;
    root.append(tab);
  });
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
