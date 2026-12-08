import { one, all } from "../shared/dom.js";

export function initNavigation() {
  function route() {
    const requested = location.hash.slice(1),
      view = ["chat", "plan", "questionnaire", "report"].includes(requested)
        ? requested
        : "chat";
    all(".view").forEach((el) => (el.hidden = el.id !== "view-" + view));
    all("[data-view]").forEach((el) =>
      el.dataset.view === view
        ? el.setAttribute("aria-current", "page")
        : el.removeAttribute("aria-current"),
    );
    one("#sidebar").classList.remove("open");
    one("#menu-toggle").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
  one("#menu-toggle").addEventListener("click", () => {
    const open = one("#sidebar").classList.toggle("open");
    one("#menu-toggle").setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      one("#sidebar").classList.remove("open");
      one("#menu-toggle").setAttribute("aria-expanded", "false");
    }
  });
}
