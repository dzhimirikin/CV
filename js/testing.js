/* ============================================================
   TESTING MODULE
   - Year filter
   - Show / hide rows
   - PDF and WEBP availability checks
   - Description button opens its PDF

   File paths are maintained in HTML data attributes.
============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const section = document.getElementById("testing");
  if (!section) return;

  const table = section.querySelector(".testing-table");
  const filter = section.querySelector("#testingYearFilter");
  const toggle = section.querySelector("#showTestingToggle");
  const count = section.querySelector("#testing-count");
  const resetButton = section.querySelector(
    '.combo-reset[data-target="testingYearFilter"]'
  );

  if (!table || !filter || !toggle) return;

  const rows = [...table.querySelectorAll("tbody tr[data-testing-id]")];
  if (!rows.length) return;

  /* ----------------------------------------------------------
     FILE AVAILABILITY
  ---------------------------------------------------------- */

  async function fileExists(path, expectedType) {
    if (!path) return false;

    try {
      const url = new URL(path, document.baseURI);
      const response = await fetch(url.href, {
        method: "GET",
        cache: "no-store"
      });

      if (!response.ok) return false;

      const contentType = (response.headers.get("content-type") || "")
        .toLowerCase();

      // Some static hosts may return a generic binary MIME type.
      // A successful response is still required; extension is also checked.
      const extension = url.pathname.split(".").pop().toLowerCase();
      const extensionMatches = expectedType === "pdf"
        ? extension === "pdf"
        : extension === "webp";

      if (!extensionMatches) return false;

      if (expectedType === "pdf") {
        return !contentType || contentType.includes("pdf") ||
          contentType.includes("octet-stream");
      }

      if (expectedType === "webp") {
        return !contentType || contentType.includes("image/webp") ||
          contentType.includes("octet-stream");
      }

      return false;
    } catch (error) {
      console.warn("[TESTING] File check failed:", path, error);
      return false;
    }
  }

  function setButtonAvailability(button, available) {
    if (!button) return;

    button.disabled = !available;
    button.classList.toggle("is-unavailable", !available);
    button.setAttribute("aria-disabled", String(!available));
  }

  async function checkRowMaterials(row) {
    const descriptionButton = row.querySelector(".testing-description-btn");
    const galleryButton = row.querySelector(".testing-gallery-btn");

    const pdfPath = descriptionButton?.dataset.descriptionPdf?.trim() || "";
    const imagePaths = (galleryButton?.dataset.galleryImages || "")
      .split(";")
      .map(path => path.trim())
      .filter(Boolean);

    // Keep controls disabled until their corresponding files are checked.
    setButtonAvailability(descriptionButton, false);
    setButtonAvailability(galleryButton, false);

    const [pdfAvailable, ...galleryResults] = await Promise.all([
      fileExists(pdfPath, "pdf"),
      ...imagePaths.map(path => fileExists(path, "webp"))
    ]);

    setButtonAvailability(descriptionButton, pdfAvailable);

    // A gallery is available only if at least one image is listed and
    // every listed image exists.
    const galleryAvailable = imagePaths.length > 0 && galleryResults.every(Boolean);
    setButtonAvailability(galleryButton, galleryAvailable);
  }

  rows.forEach(row => {
    checkRowMaterials(row);
  });

  // Description means opening the PDF; there is no separate PDF button.
  section.addEventListener("click", event => {
    const button = event.target.closest(".testing-description-btn");
    if (!button || !section.contains(button) || button.disabled) return;

    const path = button.dataset.descriptionPdf?.trim();
    if (!path) return;

    window.open(new URL(path, document.baseURI).href, "_blank", "noopener");
  });

  /* ----------------------------------------------------------
     YEAR FILTER
  ---------------------------------------------------------- */

  let showRowsBeforeFilter = toggle.checked;
  let yearFilterWasActive = filter.value !== "all";

  const years = [...new Set(
    rows.map(row => row.querySelector("td:first-child")?.textContent.trim())
      .filter(year => /^\d{4}$/.test(year))
  )].sort((a, b) => Number(b) - Number(a));

  years.forEach(year => {
    if ([...filter.options].some(option => option.value === year)) return;

    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    filter.appendChild(option);
  });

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
  }

  filter.addEventListener("change", () => {
    const hasActiveFilter = filter.value !== "all";

    if (!yearFilterWasActive && hasActiveFilter) {
      showRowsBeforeFilter = toggle.checked;
    }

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

  // Initial state: all years selected, rows hidden.
  toggle.checked = false;
  toggle.indeterminate = false;
  toggle.disabled = false;
  showRowsBeforeFilter = false;
  yearFilterWasActive = filter.value !== "all";
  applyFilter();
});
