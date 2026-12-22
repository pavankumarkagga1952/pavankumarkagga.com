// Paste your LinkedIn profile address between the quotes.
// The LinkedIn links on the site stay hidden until you do.
const LINKEDIN_URL = "";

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
