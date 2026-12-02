const filters = document.querySelector("[data-project-filters]");
if (filters) {
  const buttons = [...filters.querySelectorAll("button")];
  const cards = [...document.querySelectorAll("[data-project-categories]")];
  const empty = document.querySelector("[data-project-empty]");
  const status = document.querySelector("[data-project-status]");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
      let count = 0;
      for (const card of cards) {
        card.hidden = button.value !== "all" && !card.dataset.projectCategories.split(" ").includes(button.value);
        if (!card.hidden) count += 1;
      }
      empty.hidden = count !== 0;
      status.textContent = count ? count + (count === 1 ? " project shown" : " projects shown") : empty.textContent;
    });
  }
  filters.hidden = false;
}

const embed = document.querySelector("[data-project-embed]");
if (embed) {
  const button = embed.querySelector("button");
  const status = embed.querySelector("[role=status]");
  const frame = embed.querySelector("iframe");
  button.hidden = false;
  button.addEventListener("click", () => {
    button.disabled = true;
    status.textContent = "Loading the Tableau visualization…";
    const timeout = window.setTimeout(() => {
      status.textContent = "The visualization is taking longer than expected. You can open it in Tableau Public.";
    }, 12000);
    frame.addEventListener("load", () => {
      window.clearTimeout(timeout);
      status.textContent = "If the visualization does not display here, open it in Tableau Public.";
    }, {once: true});
    frame.addEventListener("error", () => {
      window.clearTimeout(timeout);
      status.textContent = "The visualization could not load here. Open it in Tableau Public.";
    }, {once: true});
    frame.src = frame.dataset.src;
    frame.hidden = false;
  });
}
