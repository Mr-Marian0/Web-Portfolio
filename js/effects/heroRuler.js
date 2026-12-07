import { prefersReducedMotion } from "./motion.js";

/*
  Hero ruler
  A ruler sized to the name's real width, with a px number every 80px.
  1. after the intro, the needle sweeps from 0 to the end and the ruler is
     wiped in behind it (--p), while the readout counts up to the width
  2. then, hovering the name or the ruler moves the needle to the pointer and
     the readout shows that position; leaving glides it back to the end
  On resize the ruler, numbers, and readout follow the new width.
*/
const MAJOR = 80; // px between numbered ticks, matches hero.css
const SWEEP_DELAY = 1250; // ms after html.is-ready
const SWEEP_TIME = 1100;

export function setupHeroRuler() {
  const name = document.getElementById("heroName");
  const ruler = document.getElementById("heroRuler");
  if (!name || !ruler) return;
  const nums = ruler.querySelector(".hero-ruler__nums");
  const readout = ruler.querySelector(".hero-ruler__num");

  let width = 0;
  let x = 0; // needle position in px
  let goal = 0;
  let live = false; // sweep finished, needle follows the pointer
  let raf = 0;

  const setNeedle = (px) => {
    x = px;
    ruler.style.setProperty("--x", px.toFixed(1));
    readout.textContent = String(Math.round(px));
  };

  function size() {
    width = Math.round(name.getBoundingClientRect().width);
    ruler.style.setProperty("--ruler-w", `${width}px`);
    nums.innerHTML = "";
    for (let v = 0; v <= width - 24; v += MAJOR) {
      const n = document.createElement("span");
      n.textContent = String(v);
      n.style.left = `${v}px`;
      nums.appendChild(n);
    }
    if (live && !hovering) {
      goal = width;
      setNeedle(width);
    }
  }

  /* ---- 1. sweep in ---------------------------------------------------- */
  function sweep() {
    ruler.classList.add("is-live");
    if (prefersReducedMotion) {
      ruler.style.setProperty("--p", "1");
      setNeedle(width);
      live = true;
      return;
    }
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / SWEEP_TIME);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; // ease in-out
      ruler.style.setProperty("--p", e.toFixed(4));
      setNeedle(width * e);
      if (t < 1) requestAnimationFrame(tick);
      else {
        live = true;
        goal = width;
      }
    };
    requestAnimationFrame(tick);
  }

  /* ---- 2. needle follows the pointer ---------------------------------- */
  let hovering = false;

  function glide() {
    x += (goal - x) * 0.2;
    if (Math.abs(goal - x) < 0.3) {
      setNeedle(goal);
      raf = 0;
      return;
    }
    setNeedle(x);
    raf = requestAnimationFrame(glide);
  }

  function aim(px) {
    goal = Math.max(0, Math.min(width, px));
    if (prefersReducedMotion) return setNeedle(goal);
    if (!raf) raf = requestAnimationFrame(glide);
  }

  const onMove = (e) => {
    if (!live || e.pointerType !== "mouse") return;
    hovering = true;
    aim(e.clientX - ruler.getBoundingClientRect().left);
  };
  const onLeave = () => {
    if (!live) return;
    hovering = false;
    aim(width);
  };
  [name, ruler].forEach((el) => {
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
  });
  ruler.style.pointerEvents = "auto";

  size();
  document.fonts?.ready.then(size);
  window.addEventListener("resize", size);

  // start once the intro flips html.is-ready on
  const root = document.documentElement;
  const begin = () => setTimeout(sweep, prefersReducedMotion ? 0 : SWEEP_DELAY);
  if (root.classList.contains("is-ready")) begin();
  else {
    const mo = new MutationObserver(() => {
      if (!root.classList.contains("is-ready")) return;
      mo.disconnect();
      begin();
    });
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
  }
}
