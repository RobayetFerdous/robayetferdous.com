const filters = document.querySelector(".project-filters");
const searchInput = document.getElementById("project-search");
const categoryButtons = [...filters.querySelectorAll("button[data-category]")];
const status = document.querySelector(".project-status");
const projects = [...document.querySelectorAll("#project-results .project")].map((element) => {
  const title = element.querySelector("h2 a").textContent;
  const description = element.querySelector("p").textContent;

  return {
    element,
    category: element.dataset.category,
    searchText: `${title} ${description}`.toLowerCase(),
  };
});
let selectedCategory = "all";

function showMatchingProjects() {
  const terms = searchInput.value.toLowerCase().split(/\s+/).filter(Boolean);
  let matchCount = 0;

  for (const { element, category, searchText } of projects) {
    const matchesCategory = selectedCategory === "all" || selectedCategory === category;
    const matchesSearch = terms.every((term) => searchText.includes(term));
    const visible = matchesCategory && matchesSearch;

    element.hidden = !visible;
    matchCount += Number(visible);
  }

  status.classList.toggle("visually-hidden", matchCount > 0);
  status.textContent = matchCount === 0
    ? "No projects match your search."
    : `${matchCount} ${matchCount === 1 ? "project" : "projects"} found.`;
}

searchInput.addEventListener("input", showMatchingProjects);

for (const button of categoryButtons) {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    for (const option of categoryButtons) {
      option.setAttribute("aria-pressed", String(option === button));
    }
    showMatchingProjects();
  });
}

showMatchingProjects();
filters.hidden = false;
