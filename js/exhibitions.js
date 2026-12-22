/* ============================================================
   EXHIBITIONS — YEAR FILTER + SHOW ROWS / CARDS
   Year filter uses the same reset-button pattern as Projects.
============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const section = document.getElementById("exhibitions");
  if (!section) return;

  const filter = section.querySelector("#exhibitionYearFilter");
  const toggle = section.querySelector("#showExhibitionsToggle");
  const resetButton = section.querySelector(
    '.combo-reset[data-target="exhibitionYearFilter"]'
  );
  const rows = [...section.querySelectorAll(".exhibitions-table tbody tr")];
  const count = section.querySelector("#exhibitions-count");

  if (!filter || !toggle || !rows.length) return;

  // Preserve the checkbox preference while a year filter is active.
  let showRowsBeforeFilter = toggle.checked;
  let yearFilterWasActive = filter.value !== "all";

  // Build year options from the first table column.
  const years = [...new Set(
    rows
      .map(row => row.querySelector("td:first-child")?.textContent.trim())
      .filter(year => /^\d{4}$/.test(year))
  )].sort((a, b) => Number(b) - Number(a));

  years.forEach(year => {
    if ([...filter.options].some(option => option.value === year)) return;

    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    filter.appendChild(option);
  });

  // Update every text variant in the label. Some responsive layouts keep
  // separate desktop/mobile spans; changing only the first span leaves the
  // visible mobile "Show cards" text unchanged.
  const toggleLabel = toggle.closest("label");
  const toggleLabelTexts = toggleLabel
    ? [...toggleLabel.querySelectorAll("span")]
        .filter(span => /\b(show|hide)\b/i.test(span.textContent))
        .map(span => ({ element: span, template: span.textContent.trim() }))
    : [];
  const desktopLayout = window.matchMedia("(min-width: 1025px)");

  function updateCheckboxLabel() {
    toggleLabelTexts.forEach(({ element, template }) => {
      let text = toggle.checked
        ? template.replace(/^\s*show\b/i, "Hide")
        : template.replace(/^\s*hide\b/i, "Show");

      text = desktopLayout.matches
        ? text.replace(/\bcards\b/i, "rows")
        : text.replace(/\brows\b/i, "cards");

      element.textContent = text;
    });
  }

  if (desktopLayout.addEventListener) {
    desktopLayout.addEventListener("change", updateCheckboxLabel);
  } else {
    // Compatibility with older mobile browsers.
    desktopLayout.addListener(updateCheckboxLabel);
  }

  function updateCheckboxState(hasActiveFilter) {
    toggle.indeterminate = hasActiveFilter;
    toggle.disabled = hasActiveFilter;
  }

  function applyFilter() {
    const hasActiveFilter = filter.value !== "all";

    rows.forEach(row => {
      const rowYear = row.querySelector("td:first-child")?.textContent.trim();
      const shouldShow = hasActiveFilter
        ? rowYear === filter.value
        : toggle.checked;

      row.hidden = !shouldShow;
    });

    const visible = rows.filter(row => !row.hidden).length;
    if (count) count.textContent = `${visible}/${rows.length}`;

    updateCheckboxState(hasActiveFilter);
    updateCheckboxLabel();
  }

  filter.addEventListener("change", () => {
    const hasActiveFilter = filter.value !== "all";

    // Save the user's checkbox choice only when entering filter mode.
    if (!yearFilterWasActive && hasActiveFilter) {
      showRowsBeforeFilter = toggle.checked;
    }

    // Restore that choice when the last active year filter is cleared.
    if (yearFilterWasActive && !hasActiveFilter) {
      toggle.checked = showRowsBeforeFilter;
    }

    yearFilterWasActive = hasActiveFilter;
    applyFilter();
  });

  resetButton?.addEventListener("click", () => {
    filter.value = "all";
    filter.dispatchEvent(new Event("change", { bubbles: true }));
  });

  toggle.addEventListener("change", () => {
    if (filter.value !== "all") return;
    showRowsBeforeFilter = toggle.checked;
    applyFilter();
  });

  // Initial state: All selected, checkbox off, rows hidden.
  toggle.checked = false;
  toggle.indeterminate = false;
  toggle.disabled = false;
  showRowsBeforeFilter = toggle.checked;
  yearFilterWasActive = filter.value !== "all";
  applyFilter();
});
