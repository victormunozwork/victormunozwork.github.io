const filters = document.querySelector("[data-filters]");
const cards = [...document.querySelectorAll(".service-card")];
const status = document.querySelector("[data-filter-status]");

if (filters && cards.length && status) {
  const buttons = [...filters.querySelectorAll("button")];

  function showCategory(category) {
    let count = 0;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.value === category));
    }
    for (const card of cards) {
      card.hidden = category !== "all" && card.dataset.category !== category;
      if (!card.hidden) count += 1;
    }
    status.textContent = count === 1 ? "1 service shown" : count + " services shown";
  }

  for (const button of buttons) {
    button.addEventListener("click", () => showCategory(button.value));
  }
  filters.hidden = false;
}
