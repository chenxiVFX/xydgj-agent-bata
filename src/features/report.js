import { one } from "../shared/dom.js";
import { state } from "../state/workspace.js";

export function initReport() {
  function badges() {
    one("#badge-stage").replaceChildren();
    for (let offset = -1; offset <= 1; offset++) {
      const index = state.badge + offset,
        el = document.createElement("div");
      el.className =
        "badge-item" +
        (offset === 0 ? " active" : "") +
        (index === 2 ? " locked" : "");
      if (index < 0 || index > 2) {
        el.className = "badge-empty";
        one("#badge-stage").append(el);
        continue;
      }
      const image = document.createElement("img");
      image.src = `public/assets/badge-${index + 1}.webp`;
      image.alt = index === 2 ? "未解锁学习徽章剪影" : "学习徽章";
      image.width = 90;
      image.height = 95;
      const label = document.createElement("p");
      label.textContent = `Lv. ${index + 1} · 学习新苗${["铜", "银", "金"][index]}`;
      const date = document.createElement("small");
      date.textContent =
        index === 2 ? "待点亮" : ["2026-12-01 达成", "2026-12-06 达成"][index];
      el.append(image, label, date);
      one("#badge-stage").append(el);
    }
    one("#previous-badge").disabled = state.badge === 0;
    one("#next-badge").disabled = state.badge === 2;
  }
  one("#previous-badge").addEventListener("click", () => {
    state.badge = Math.max(0, state.badge - 1);
    badges();
  });
  one("#next-badge").addEventListener("click", () => {
    state.badge = Math.min(2, state.badge + 1);
    badges();
  });
  for (let i = 0; i < 84; i++) {
    const cell = document.createElement("span");
    cell.className = "heat-" + ((i * 7 + 3) % 9 > 4 ? 0 : (i % 4) + 1);
    cell.title = "学习活动";
    one("#heatmap").append(cell);
  }
  one("#report-reset").addEventListener("click", () => {
    location.hash = "report";
    location.reload();
  });

  badges();
}
