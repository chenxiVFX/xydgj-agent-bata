"use strict";
document
  .querySelector(".glass-nav .cursor-pointer")
  ?.addEventListener("click", () =>
    window.scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    }),
  );
document
  .querySelectorAll("[data-scroll-target]")
  .forEach((button) =>
    button.addEventListener("click", () =>
      document
        .getElementById(button.dataset.scrollTarget)
        ?.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        }),
    ),
  );
