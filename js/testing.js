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
     VIDEO AND GOOGLE MAP — DATA IS STORED ON EACH HTML ROW
     data-testing-videos='[{"title":"...","url":"..."}]'
     data-testing-lat="..." data-testing-lng="..."
  ---------------------------------------------------------- */

  // Add only the small amount of styling needed for the per-row video menu.
  if (!document.getElementById("testing-video-menu-styles")) {
    const style = document.createElement("style");
    style.id = "testing-video-menu-styles";
    style.textContent = `
      .testing-video-dropdown { position: relative; display: inline-block; }
      .testing-video-menu {
        display: none; position: absolute; z-index: 1000; left: 0; top: 100%;
        min-width: 190px; max-width: 280px; padding: 5px;
        background: var(--card-bg, #fff); border: 1px solid #bbb;
        border-radius: 6px; box-shadow: 0 4px 12px rgba(0,0,0,.18);
      }
      .testing-video-dropdown.open .testing-video-menu { display: block; }
      .testing-video-menu-item {
        display: block; width: 100%; padding: 8px 10px; border: 0;
        background: transparent; color: inherit; text-align: left;
        cursor: pointer; white-space: normal;
      }
      .testing-video-menu-item:hover { background: rgba(0,0,0,.08); }
    `;
    document.head.appendChild(style);
  }

  function openTestingVideo(url) {
    const absoluteUrl = new URL(url, document.baseURI).href;
    if (typeof window.openVideoModal === "function") {
      window.openVideoModal(absoluteUrl);
    } else {
      // Fallback if the shared video modal script is unavailable.
      window.open(absoluteUrl, "_blank", "noopener");
    }
  }

  function readRowVideos(row) {
    const raw = row.dataset.testingVideos?.trim();
    if (!raw) return [];

    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(video => video && typeof video.title === "string" &&
          typeof video.url === "string" && video.url.trim())
        .slice(0, 4)
        .map(video => ({ title: video.title.trim() || "Video", url: video.url.trim() }));
    } catch (error) {
      console.warn("[TESTING] Invalid data-testing-videos:", row.dataset.testingId, error);
      return [];
    }
  }

  function validCoordinate(value, min, max) {
    if (value === undefined || value === null || value.trim() === "") return false;
    const number = Number(value);
    return Number.isFinite(number) && number >= min && number <= max;
  }

  rows.forEach(row => {
    const actions = row.querySelector(".testing-actions");
    if (!actions) return;

    // VIDEO
    const videos = readRowVideos(row);
    const videoDropdown = document.createElement("div");
    videoDropdown.className = "testing-video-dropdown";

    const videoButton = document.createElement("button");
    videoButton.type = "button";
    videoButton.className = "testing-btn testing-video-btn";
    videoButton.textContent = "Video";
    videoButton.disabled = videos.length === 0;
    videoButton.classList.toggle("is-unavailable", videos.length === 0);
    videoButton.setAttribute("aria-disabled", String(videos.length === 0));
    videoDropdown.appendChild(videoButton);

    const videoMenu = document.createElement("div");
    videoMenu.className = "testing-video-menu";
    videoMenu.setAttribute("role", "menu");

    videos.forEach(video => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "testing-video-menu-item";
      item.textContent = video.title;
      item.setAttribute("role", "menuitem");
      item.addEventListener("click", () => {
        videoDropdown.classList.remove("open");
        openTestingVideo(video.url);
      });
      videoMenu.appendChild(item);
    });

    videoDropdown.appendChild(videoMenu);
    actions.appendChild(videoDropdown);

    videoButton.addEventListener("click", event => {
      event.stopPropagation();
      if (!videos.length) return;
      if (videos.length === 1) {
        openTestingVideo(videos[0].url);
        return;
      }
      // Close other TESTING video menus before opening this one.
      section.querySelectorAll(".testing-video-dropdown.open").forEach(menu => {
        if (menu !== videoDropdown) menu.classList.remove("open");
      });
      videoDropdown.classList.toggle("open");
    });

    // GOOGLE MAP — both coordinates are required; neither is inherited.
    const lat = row.dataset.testingLat?.trim() || "";
    const lng = row.dataset.testingLng?.trim() || "";
    const mapButton = document.createElement("button");
    mapButton.type = "button";
    mapButton.className = "testing-btn testing-map-btn";
    mapButton.textContent = "Google Map";

    const hasCoordinates = validCoordinate(lat, -90, 90) &&
      validCoordinate(lng, -180, 180);
    mapButton.disabled = !hasCoordinates;
    mapButton.classList.toggle("is-unavailable", !hasCoordinates);
    mapButton.setAttribute("aria-disabled", String(!hasCoordinates));

    if (hasCoordinates) {
      mapButton.addEventListener("click", () => {
        const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lat)},${encodeURIComponent(lng)}&zoom=17`;
        window.open(url, "_blank", "noopener");
      });
    }

    actions.appendChild(mapButton);
  });

  // Close video menus when clicking elsewhere.
  document.addEventListener("click", event => {
    if (!event.target.closest(".testing-video-dropdown")) {
      section.querySelectorAll(".testing-video-dropdown.open").forEach(menu => {
        menu.classList.remove("open");
      });
    }
  });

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
