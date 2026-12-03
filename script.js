const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const filterStatus = document.querySelector("#filter-status");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#primary-nav");
const currentYear = document.querySelector("#current-year");

function filterProjects(filter) {
  let visibleCount = 0;

  for (const card of projectCards) {
    const matches = filter === "all" || card.dataset.category === filter;
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  }

  filterStatus.textContent = `${visibleCount} ${visibleCount === 1 ? "project" : "projects"} shown.`;
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    for (const item of filterButtons) {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    }

    filterProjects(filter);
  });
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  siteNav.classList.toggle("is-open", !isExpanded);
});

for (const link of siteNav.querySelectorAll("a")) {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  });
}

currentYear.textContent = String(new Date().getFullYear());
filterProjects("all");
