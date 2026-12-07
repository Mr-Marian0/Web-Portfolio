import { prefersReducedMotion, EASE_IN_OUT } from "../effects/motion.js";

/*
  Night / day theme switch.
  The starting theme is set by the inline script in index.html (saved choice,
  else the system setting) so the first paint is already right. Here the
  button flips it, saves the choice, and tells canvas effects to redraw
  through a "themechange" event on window.
  Where the browser supports view transitions, the new theme grows out of
  the button as a circle. Otherwise (or with reduced motion) it swaps at once.
*/
const KEY = "theme";

function savedTheme() {
  try {
    return localStorage.getItem(KEY);
  } catch (e) {
    return null; // storage blocked: the switch still works for this visit
  }
}

export function setupThemeToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  const root = document.documentElement;

  const current = () => (root.dataset.theme === "light" ? "light" : "dark");

  function sync() {
    const label = current() === "light" ? "Switch to night theme" : "Switch to day theme";
    btn.setAttribute("aria-label", label);
    btn.title = label;
  }

  function apply(theme) {
    root.dataset.theme = theme;
    sync();
    window.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }));
  }

  btn.addEventListener("click", () => {
    const next = current() === "light" ? "dark" : "light";
    try {
      localStorage.setItem(KEY, next);
    } catch (e) {
      /* storage blocked: keep going */
    }

    if (!document.startViewTransition || prefersReducedMotion) {
      apply(next);
      return;
    }

    const box = btn.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => apply(next));
    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: EASE_IN_OUT, pseudoElement: "::view-transition-new(root)" }
      );
    });
  });

  // with no saved choice, keep following the system setting
  matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
    if (!savedTheme()) apply(e.matches ? "light" : "dark");
  });

  sync();
}
