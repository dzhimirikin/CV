
/* ============================================================
   TESTING — YEAR FILTER + SHOW ROWS / CARDS
   + DOCUMENT AND GALLERY AVAILABILITY CHECK
============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  const section = document.getElementById("testing");
  if (!section) return;

  const filter = section.querySelector("#testingYearFilter");
  const toggle = section.querySelector("#showTestingToggle");

  const resetButton = section.querySelector(
    '.combo-reset[data-target="testingYearFilter"]'
  );

  const rows = [
    ...section.querySelectorAll(".testing-table tbody tr")
  ];

  const count = section.querySelector("#testing-count");

  if (!filter || !toggle || !rows.length) return;


  /* ============================================================
     MATERIAL FILES
  ============================================================ */

  const testingMaterials = {
    "lakhta-ft01": {
      pdf: "Testing/Lakhta_FT01/Lakhta_FT01_RUS.pdf",

      gallery: [
        "Testing/Lakhta_FT01/Lakhta_FT01_001.webp",
        "Testing/Lakhta_FT01/Lakhta_FT01_002.webp",
        "Testing/Lakhta_FT01/Lakhta_FT01_003.webp",
        "Testing/Lakhta_FT01/Lakhta_FT01_004.webp"
      ]
    }
  };





async function fileExists(path) {
  try {
    const url = new URL(path, document.baseURI);

    const response = await fetch(url, {
      method: "GET",
      cache: "no-store"
    });

    const contentType = (
      response.headers.get("content-type") || ""
    ).toLowerCase();

    const extension = path.split(".").pop().toLowerCase();

    let available = false;

    if (response.ok) {
      if (extension === "pdf") {
        available = contentType.includes("application/pdf");
      }

      if (extension === "webp") {
        available = contentType.includes("image/webp");
      }
    }

    console.log("[TESTING FILE CHECK]", {
      path,
      status: response.status,
      contentType,
      redirected: response.redirected,
      finalUrl: response.url,
      available
    });

    return available;

  } catch (error) {
    console.error("[TESTING FILE CHECK ERROR]", path, error);
    return false;
  }
}





  function setButtonAvailability(button, available) {

    if (!button) return;

    button.disabled = !available;
    button.classList.toggle("is-unavailable", !available);

    button.setAttribute(
      "aria-disabled",
      String(!available)
    );

  }


  async function checkTestingMaterials() {

    for (const row of rows) {

      const id = row.dataset.testingId;
      const materials = testingMaterials[id];

      if (!materials) continue;

      const descriptionButton = row.querySelector(
        ".testing-description-btn"
      );

      const galleryButton = row.querySelector(
        ".testing-gallery-btn"
      );


      // Disable buttons until the checks are complete.

      setButtonAvailability(descriptionButton, false);
      setButtonAvailability(galleryButton, false);


      // Check PDF.

      const pdfAvailable = await fileExists(materials.pdf);

      setButtonAvailability(
        descriptionButton,
        pdfAvailable
      );


      // Gallery is enabled only when all photographs exist.

      const galleryResults = await Promise.all(
        materials.gallery.map(fileExists)
      );

      const galleryAvailable = galleryResults.every(Boolean);

      setButtonAvailability(
        galleryButton,
        galleryAvailable
      );

    }

  }


  // Run availability checks.

  checkTestingMaterials();


  /* ============================================================
     YEAR FILTER
  ============================================================ */

  let showRowsBeforeFilter = toggle.checked;
  let yearFilterWasActive = filter.value !== "all";


  // Build year options from the first table column.

  const years = [...new Set(
    rows
      .map(row => row.querySelector("td:first-child")?.textContent.trim())
      .filter(year => /^\d{4}$/.test(year))
  )].sort((a, b) => Number(b) - Number(a));


  years.forEach(year => {

    if ([...filter.options].some(option => option.value === year)) {
      return;
    }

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

      const rowYear = row
        .querySelector("td:first-child")
        ?.textContent.trim();

      const shouldShow = hasActiveFilter
        ? rowYear === filter.value
        : toggle.checked;

      row.hidden = !shouldShow;

    });

    const visible = rows.filter(row => !row.hidden).length;

    if (count) {
      count.textContent = `${visible}/${rows.length}`;
    }

    updateCheckboxState(hasActiveFilter);

  }


  // Year filter.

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


  // Reset year filter.

  resetButton?.addEventListener("click", () => {

    filter.value = "all";

    filter.dispatchEvent(
      new Event("change", { bubbles: true })
    );

  });


  // Show / hide rows.

  toggle.addEventListener("change", () => {

    if (filter.value !== "all") return;

    showRowsBeforeFilter = toggle.checked;

    applyFilter();

  });


  // Initial state: all years, checkbox off, rows hidden.

  toggle.checked = false;
  toggle.indeterminate = false;
  toggle.disabled = false;

  showRowsBeforeFilter = toggle.checked;
  yearFilterWasActive = filter.value !== "all";

  applyFilter();

});
