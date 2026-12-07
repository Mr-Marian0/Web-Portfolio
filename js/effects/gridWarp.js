import { prefersReducedMotion } from "./motion.js";

/*
  Background grid warp
  The flat blueprint grid is redrawn on a canvas so it can bend: around the
  pointer the lines bulge outward like a ball pushed up under a sheet, and
  they glow brighter near the centre. The ball follows the pointer with a
  little lag and sinks back flat when the pointer leaves the page.
  Only lines near the ball are subdivided, and frames run only while the
  warp is moving, so it costs nothing at rest.
  Skipped on touch screens and with reduced motion: the CSS grid stays.
*/
const CELL = 42; // must match .grid-overlay background-size
const RADIUS = 150; // reach of the bulge in px
const PUSH = 0.55; // how far lines get pushed outward
const STEP = 10; // px between points on a bent line
// line colours come from the theme tokens and are re-read when it changes
let BASE = "rgba(122, 162, 204, 0.07)"; // --bp-grid
let GLOW = "rgba(140, 186, 230, 0.32)"; // --bp-grid-glow

function readColors() {
  const css = getComputedStyle(document.documentElement);
  BASE = css.getPropertyValue("--bp-grid").trim() || BASE;
  GLOW = css.getPropertyValue("--bp-grid-glow").trim() || GLOW;
}

export function setupGridWarp() {
  const overlay = document.querySelector(".grid-overlay");
  if (!overlay || prefersReducedMotion) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  overlay.appendChild(canvas);
  overlay.classList.add("grid-overlay--canvas");

  let w = 0;
  let h = 0;
  const target = { x: -9999, y: -9999, s: 0 }; // where the ball wants to be
  const ball = { x: -9999, y: -9999, s: 0 }; // where it is (eased)
  let running = false;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  // bulge: push a point away from the ball, strongest a little off-centre
  function warp(px, py) {
    const dx = px - ball.x;
    const dy = py - ball.y;
    const f = PUSH * ball.s * Math.exp(-(dx * dx + dy * dy) / (RADIUS * RADIUS));
    return [px + dx * f, py + dy * f];
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const active = ball.s > 0.002;
    const reach = RADIUS * 2.6;

    if (active) {
      const g = ctx.createRadialGradient(ball.x, ball.y, 0, ball.x, ball.y, RADIUS * 1.6);
      g.addColorStop(0, GLOW);
      g.addColorStop(1, BASE);
      ctx.strokeStyle = g;
    } else {
      ctx.strokeStyle = BASE;
    }
    ctx.lineWidth = 1;
    ctx.beginPath();

    // vertical lines (at x = 0.5 so 1px lines stay crisp, like the CSS grid)
    for (let x = 0.5; x <= w + CELL; x += CELL) {
      if (!active || Math.abs(x - ball.x) > reach) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        continue;
      }
      const y0 = Math.max(0, ball.y - reach);
      const y1 = Math.min(h, ball.y + reach);
      ctx.moveTo(x, 0);
      for (let y = y0; y <= y1; y += STEP) ctx.lineTo(...warp(x, y));
      ctx.lineTo(x, h);
    }

    // horizontal lines
    for (let y = 0.5; y <= h + CELL; y += CELL) {
      if (!active || Math.abs(y - ball.y) > reach) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        continue;
      }
      const x0 = Math.max(0, ball.x - reach);
      const x1 = Math.min(w, ball.x + reach);
      ctx.moveTo(0, y);
      for (let x = x0; x <= x1; x += STEP) ctx.lineTo(...warp(x, y));
      ctx.lineTo(w, y);
    }
    ctx.stroke();
  }

  function frame() {
    ball.x += (target.x - ball.x) * 0.18;
    ball.y += (target.y - ball.y) * 0.18;
    ball.s += (target.s - ball.s) * 0.08;
    draw();

    const settled =
      Math.abs(target.x - ball.x) < 0.3 && Math.abs(target.y - ball.y) < 0.3 && Math.abs(target.s - ball.s) < 0.002;
    if (settled) {
      ball.s = target.s;
      draw();
      running = false;
      return;
    }
    requestAnimationFrame(frame);
  }

  function kick() {
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      if (ball.s < 0.01) {
        // appear where the pointer is instead of sliding in from far away
        ball.x = e.clientX;
        ball.y = e.clientY;
      }
      target.x = e.clientX;
      target.y = e.clientY;
      target.s = 1;
      kick();
    },
    { passive: true }
  );

  document.documentElement.addEventListener("pointerleave", () => {
    target.s = 0;
    kick();
  });

  window.addEventListener("resize", resize);
  window.addEventListener("themechange", () => {
    readColors();
    draw();
  });
  readColors();
  resize();
}
