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

// LinkedIn video slider (the list of videos is in index.html)
const videoSection = document.querySelector(".videos");

if (videoSection && typeof VIDEOS !== "undefined" && VIDEOS.length) {
  const track = videoSection.querySelector(".video-track");
  const arrows = videoSection.querySelector(".video-arrows");
  const [previous, next] = arrows.querySelectorAll("button");
  const player = document.querySelector(".video-player");
  const frame = player.querySelector("iframe");

  // A full post address contains the post number that LinkedIn needs to play it here
  const embedAddress = (link) => {
    const post = link.replace(/%3A/gi, ":").match(/(activity|ugcPost|share)[:-](\d{10,25})/i);
    if (!post) return "";
    const kind = { activity: "activity", ugcpost: "ugcPost", share: "share" }[post[1].toLowerCase()];
    return `https://www.linkedin.com/embed/feed/update/urn:li:${kind}:${post[2]}?compact=1`;
  };

  VIDEOS.forEach((video) => {
    const item = document.createElement("li");
    const card = document.createElement("a");
    card.className = "video-card";
    card.href = video.link;
    card.target = "_blank";
    card.rel = "noopener";

    const cover = document.createElement("span");
    cover.className = video.image ? "video-cover" : "video-cover uses-photo";
    const picture = document.createElement("img");
    picture.src = video.image || document.querySelector(".portrait img").src;
    picture.alt = "";
    const play = document.createElement("span");
    play.className = "video-play";
    cover.append(picture, play);

    const title = document.createElement("span");
    title.className = "video-title";
    title.textContent = video.title;
    card.append(cover, title);

    const address = embedAddress(video.link);
    if (address) {
      card.addEventListener("click", (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        frame.src = address;
        frame.title = video.title;
        player.querySelector("a").href = video.link;
        player.showModal();
      });
    }
    item.append(card);
    track.append(item);
  });

  player.querySelector("button").addEventListener("click", () => player.close());
  player.addEventListener("click", (event) => { if (event.target === player) player.close(); });
  player.addEventListener("close", () => { frame.src = "about:blank"; });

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

  videoSection.hidden = false;
  updateArrows();
}
