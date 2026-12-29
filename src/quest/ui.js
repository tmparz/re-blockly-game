// Small Quest Lab UI helpers: failure messages and the in-page confirm dialog.
import { BLOCK_LABELS } from "./blocks.js";
import { pick, t } from "./i18n.js";

const show = (value) => (Array.isArray(value) ? `[${value.join(", ")}]` : value);

// shown: the map that just played. When it failed too, explain that one, not the first failing map.
export function describeFailure(evaluation, mission, shown = null) {
  if (evaluation.failedIndex != null && evaluation.maps[shown]?.ok === false && shown !== evaluation.failedIndex) {
    return describeFailure({ ...evaluation, reason: evaluation.maps[shown].reason, failedIndex: shown }, mission);
  }
  // A mission can add its own nudge for a failure it expects, e.g. hitting the wall when the counter never reaches 0.
  const extra = mission.failureHints?.[evaluation.reason];
  if (evaluation.reason === "require") {
    if (extra) return pick(extra); // the answer was right, so the mission says what to change
    return t("require", { block: BLOCK_LABELS[evaluation.op](), n: evaluation.n });
  }
  // Chinese sentences need no space between them.
  const withNudge = (text) => text + (extra ? (/[。！？]$/.test(text) ? "" : " ") + pick(extra) : "");
  if (evaluation.reason === "tooManyBlocks") return withNudge(t("tooManyBlocks", { count: evaluation.blocks, max: mission.maxBlocks }));
  const failed = evaluation.maps[evaluation.failedIndex];
  const multi = mission.maps.length > 1 && evaluation.failedIndex != null;
  const prefix = multi ? t("failedOnMap", { n: evaluation.failedIndex + 1 }) : "";
  const text = t(failureKey(evaluation.reason, failed), { n: mission.win?.exactGems, want: show(failed?.want), said: show(failed?.said) });
  return prefix + withNudge(text);
}

// A wrong number only says "bigger" or "smaller", so the answer can't simply be copied into "set counter to …".
function failureKey(reason, failed) {
  if (reason !== "wrongSay" || typeof failed?.want !== "number" || typeof failed?.said !== "number") return reason;
  return failed.said < failed.want ? "wrongSayBigger" : "wrongSaySmaller";
}

// In-page confirm: window.confirm() is silently suppressed in iframes and some tablet/classroom browsers.
export function askConfirm(message) {
  return new Promise((resolve) => {
    const overlay = document.createElement("div");
    overlay.className = "confirm-overlay";
    overlay.innerHTML = `<div class="confirm-box" role="alertdialog" aria-modal="true"><p></p><div class="confirm-actions"><button type="button" class="btn btn-soft" data-ok="0"></button><button type="button" class="btn btn-warm" data-ok="1"></button></div></div>`;
    overlay.querySelector("p").textContent = message;
    overlay.querySelector('[data-ok="0"]').textContent = t("cancel");
    overlay.querySelector('[data-ok="1"]').textContent = t("ok");
    const close = (ok) => {
      overlay.remove();
      resolve(ok);
    };
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) close(false);
      const ok = event.target.closest("[data-ok]")?.dataset.ok;
      if (ok != null) close(ok === "1");
    });
    document.body.append(overlay);
    overlay.querySelector('[data-ok="1"]').focus();
  });
}
