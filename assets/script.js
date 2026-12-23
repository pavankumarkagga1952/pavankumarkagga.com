// Your LinkedIn profile address, used in the footer and on the contact page
const LINKEDIN_URL = "https://www.linkedin.com/in/pavan-kumar-kagga-936888210/";

document.documentElement.classList.add("js");

if (LINKEDIN_URL) {
  document.querySelectorAll("[data-linkedin]").forEach((item) => {
    item.querySelector("a").href = LINKEDIN_URL;
    item.hidden = false;
  });
}

// Phone menu
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".site-nav");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}

menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setMenu(false);
    menuButton.focus();
  }
});

// Project filters
const filters = document.querySelectorAll("[data-filter]");
const projects = document.querySelectorAll("[data-tags]");
const status = document.querySelector(".filter-status");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const area = button.dataset.filter;
    let shown = 0;
    projects.forEach((project) => {
      const match = area === "all" || project.dataset.tags.split(" ").includes(area);
      project.hidden = !match;
      if (match) shown += 1;
    });
    filters.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    status.textContent = area === "all" ? "" : `Showing ${shown} of ${projects.length} projects`;
  });
});

// Video slider: the arrows appear when there are more videos than fit on the screen
const track = document.querySelector(".video-track");

if (track) {
  const arrows = document.querySelector(".video-arrows");
  const [previous, next] = arrows.querySelectorAll("button");

  const updateArrows = () => {
    const end = track.scrollWidth - track.clientWidth;
    arrows.hidden = end < 5;
    previous.disabled = track.scrollLeft < 5;
    next.disabled = track.scrollLeft > end - 5;
  };
  const slide = (direction) => {
    const step = track.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({ left: direction * step });
  };
  previous.addEventListener("click", () => slide(-1));
  next.addEventListener("click", () => slide(1));
  track.addEventListener("scroll", updateArrows, { passive: true });
  window.addEventListener("resize", updateArrows);
  updateArrows();

  // Starting one video pauses the others
  const videos = track.querySelectorAll("video");
  videos.forEach((video) => {
    video.addEventListener("play", () => {
      videos.forEach((other) => { if (other !== video) other.pause(); });
    });
  });
}
