export const one = (selector) => document.querySelector(selector);
export const all = (selector) => [...document.querySelectorAll(selector)];

let toastTimer;
export function toast(message) {
  one("#toast").textContent = message;
  one("#toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    one("#toast").hidden = true;
  }, 2600);
}
