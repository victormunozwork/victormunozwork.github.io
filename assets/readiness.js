for (const checklist of document.querySelectorAll("[data-readiness]")) {
  const fieldset = checklist.querySelector("fieldset");
  const boxes = [...fieldset.querySelectorAll('input[type="checkbox"]')];
  const progress = checklist.querySelector("progress");
  const count = checklist.querySelector("[data-readiness-count]");

  function update() {
    const completed = boxes.filter(box => box.checked).length;
    progress.value = completed;
    count.textContent = completed + " of " + boxes.length + " complete";
  }

  fieldset.disabled = false;
  checklist.querySelector(".readiness-progress").hidden = false;
  fieldset.addEventListener("change", update);
  window.addEventListener("pageshow", update);
  update();
}
