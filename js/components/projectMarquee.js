import { projects } from "../data/projects.js";
import { openModal } from "./projects.js";

/*
  SOFTWARE PROJECTS logo strip (under the hero)
  - every project with a `brand` block shows its logo on a plate that matches
    the logo's own background
  - the logos loop sideways forever; the list is drawn twice and the track
    slides by exactly one list width (in px, measured at rest) so the loop has
    no seam and does not jump when a tile expands
  - hovering (or keyboard focus) pauses the strip and expands that tile to show
    the name and a one-line pitch; clicking opens the project modal
  - the second copy is hidden from screen readers and the tab order
*/
const SPEED = 50; // pixels per second

export function renderProjectMarquee() {
  const host = document.getElementById("projectMarquee");
  const viewport = host?.querySelector(".project-marquee__viewport");
  if (!viewport) return;

  const branded = projects.map((project, index) => ({ project, index })).filter(({ project }) => project.brand);
  if (!branded.length) {
    host.hidden = true;
    return;
  }

  const track = document.createElement("div");
  track.className = "project-marquee__track";

  const buildList = (isCopy) => {
    const list = document.createElement("ul");
    list.className = "project-marquee__list";
    if (isCopy) list.setAttribute("aria-hidden", "true");

    branded.forEach(({ project, index }) => {
      const { name, logo, plate, tagline } = project.brand;
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "project-tile";
      btn.style.setProperty("--plate", plate || "var(--bp-panel)");
      if (isCopy) btn.tabIndex = -1;
      btn.setAttribute("aria-label", `${name}: ${tagline}. Open project details`);
      btn.innerHTML = `
        <span class="project-tile__plate"><img src="${logo}" alt="" draggable="false"></span>
        <span class="project-tile__info" aria-hidden="true">
          <span class="project-tile__inner">
            <span class="project-tile__name">${name}</span>
            <span class="project-tile__line">${tagline}</span>
          </span>
        </span>`;
      btn.addEventListener("click", () => openModal(index));
      li.appendChild(btn);
      list.appendChild(li);
    });
    return list;
  };

  const first = buildList(false);
  track.append(first, buildList(true));
  viewport.appendChild(track);

  // loop distance and duration come from the list width with no tile expanded
  const measure = () => {
    if (track.querySelector(".project-tile:hover, .project-tile:focus-visible")) return;
    const width = first.offsetWidth;
    if (!width) return;
    track.style.setProperty("--loop-w", `${width}px`);
    track.style.setProperty("--marquee-dur", `${(width / SPEED).toFixed(1)}s`);
  };
  measure();
  document.fonts?.ready.then(measure);
  first.querySelectorAll("img").forEach((img) => img.addEventListener("load", measure, { once: true }));
  window.addEventListener("resize", measure);
}
