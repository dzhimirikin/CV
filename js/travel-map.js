(() => {
  "use strict";

  const DATA = window.TravelMapData || {
    visited: [],
    lived: [],
    want: [],
    coordinates: {}
  };

  const COLORS = {
    visited: "#79b84b",
    lived: "#f0a34a",
    want: "#b47ac5",
    neutral: "#d8e0e8"
  };

  const LABELS = {
    en: {
      title: "Travel Map",
      geography: "Geography",
      stopRotation: "Stop rotation",
      resumeRotation: "Rotate",
      visited: "Visited",
      lived: "Lived",
      want: "Want to visit",
      select: "Select a country",
      close: "Close",
      showAll: "Show all",
      fullscreen: "Full screen",
      exitFullscreen: "Exit full screen",
      note: "Select a country on the globe to see its status.",
      loading: "Loading 3D globe…",
      loadError: "Unable to load the 3D globe. Check your internet connection."
    },
    ru: {
      title: "Карта путешествий",
      geography: "География",
      stopRotation: "Остановить вращение",
      resumeRotation: "Вращать",
      visited: "Посещённые",
      lived: "Жил",
      want: "Хочу посетить",
      select: "Выберите страну",
      close: "Закрыть",
      showAll: "Показать весь глобус",
      fullscreen: "Полный экран",
      exitFullscreen: "Выйти из полного экрана",
      note: "Выберите страну на глобусе, чтобы увидеть её статус.",
      loading: "Загрузка 3D-глобуса…",
      loadError: "Не удалось загрузить глобус. Проверьте подключение к интернету."
    },
    et: {
      title: "Reisikaart",
      geography: "Geograafia",
      stopRotation: "Peata pöörlemine",
      resumeRotation: "Pane pöörlema",
      visited: "Külastatud",
      lived: "Elanud",
      want: "Soovin külastada",
      select: "Vali riik",
      close: "Sulge",
      showAll: "Näita kogu gloobust",
      fullscreen: "Täisekraan",
      exitFullscreen: "Välju täisekraanilt",
      note: "Riigi staatuse nägemiseks vali gloobusel riik.",
      loading: "3D-gloobuse laadimine…",
      loadError: "3D-gloobuse laadimine ebaõnnestus. Kontrolli internetiühendust."
    }
  };

  let globe = null;
  let initialized = false;
  let loadingPromise = null;
  let selectedCountryName = null;
  let hoveredCountryName = null;

  const categoryFilters = {
    visited: true,
    lived: true,
    want: true
  };

  function displayedCountryStatus(name) {
    const status = countryStatus(name);
    return status !== "neutral" && categoryFilters[status] ? status : "neutral";
  }

  function countryPolygonAltitude(feature) {
    const name = feature?.properties?.name;
    const status = displayedCountryStatus(name);

    if (name && name === selectedCountryName) return 0.035;
    if (name && name === hoveredCountryName) return 0.025;

    return status === "neutral" ? 0.008 : 0.015;
  }

  function refreshCountryHighlight() {
    if (!globe) return;

    globe
      .polygonAltitude(countryPolygonAltitude)
      .polygonStrokeColor(feature => {
        const name = feature?.properties?.name;
        if (name && name === selectedCountryName) return "#ffffff";
        if (name && name === hoveredCountryName) return "#f5d76e";
        return "#65717c";
      })
      .polygonSideColor(feature => {
        const name = feature?.properties?.name;
        if (name && name === selectedCountryName) return "rgba(255,255,255,0.42)";
        if (name && name === hoveredCountryName) return "rgba(245,215,110,0.32)";
        return "rgba(90,110,130,0.12)";
      });
  }

  const $ = (selector, root = document) => root.querySelector(selector);

  function currentLanguage() {
    const value = (document.documentElement.lang || "en").toLowerCase();
    if (value.startsWith("ru")) return "ru";
    if (value.startsWith("et")) return "et";
    return "en";
  }

  function translations() {
    return LABELS[currentLanguage()];
  }

  function countryStatus(name) {
    if ((DATA.lived || []).includes(name)) return "lived";
    if ((DATA.visited || []).includes(name)) return "visited";
    if ((DATA.want || []).includes(name)) return "want";
    return "neutral";
  }

  function countryNames() {
    return [...new Set([
      ...(DATA.visited || []),
      ...(DATA.lived || []),
      ...(DATA.want || [])
    ])];
  }

  function loadScript(src, isReady) {
    return new Promise((resolve, reject) => {
      if (typeof isReady === "function" && isReady()) {
        resolve();
        return;
      }

      let script = [...document.scripts].find(item => item.src === src);

      const finish = () => {
        if (typeof isReady !== "function" || isReady()) {
          if (script) script.dataset.loaded = "true";
          resolve();
        } else {
          reject(new Error("Library loaded but its global object is unavailable: " + src));
        }
      };

      if (script) {
        if (script.dataset.loaded === "true" ||
            script.readyState === "loaded" ||
            script.readyState === "complete") {
          finish();
          return;
        }

        script.addEventListener("load", finish, { once: true });
        script.addEventListener("error", () => {
          reject(new Error("Failed to load library: " + src));
        }, { once: true });
        return;
      }

      script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = finish;
      script.onerror = () => {
        reject(new Error("Failed to load library: " + src));
      };
      document.head.appendChild(script);
    });
  }

  function updateLabels() {
    const labels = translations();

    $("#tm-title").textContent = labels.title;
    $("#tm-geography-title").textContent = labels.geography;
    const stopRotationCheckbox = $("#tm-stop-rotation");
    const stopRotationLabel = $("#tm-stop-rotation-label");

    if (stopRotationCheckbox && stopRotationLabel) {
      stopRotationLabel.textContent = stopRotationCheckbox.checked
        ? labels.resumeRotation
        : labels.stopRotation;
      stopRotationCheckbox.setAttribute("aria-label", labels.stopRotation);
    }
    $("#tm-visited-label").textContent = labels.visited;
    $("#tm-lived-label").textContent = labels.lived;
    $("#tm-want-label").textContent = labels.want;
    $("#tm-close").setAttribute("aria-label", labels.close);
    const showAllButton = $("#tm-show-all");
    if (showAllButton) showAllButton.textContent = labels.showAll;
    updateFullscreenButton();
    $("#tm-country-name").textContent = labels.select;
    $("#tm-country-status").textContent = "";
    $("#tm-note").textContent = labels.note;
    $("#tm-loading").textContent = labels.loading;

    $("#tm-visited-count").textContent = new Set(DATA.visited || []).size;
    $("#tm-lived-count").textContent = new Set(DATA.lived || []).size;
    $("#tm-want-count").textContent = new Set(DATA.want || []).size;
  }

  function createModal() {
    if ($("#travel-map-modal")) return;

    const modal = document.createElement("div");
    modal.id = "travel-map-modal";
    modal.className = "project-map-modal travel-map-modal";
    modal.hidden = true;

    const showFullscreenButton =
      window.innerWidth > 1024 &&
      window.matchMedia('(min-width: 1025px)').matches &&
      !window.matchMedia('(pointer: coarse)').matches;

    modal.innerHTML = `
      <section class="project-map-window travel-map-window"
               role="dialog"
               aria-modal="true"
               aria-labelledby="tm-title">

        <div class="project-map-header">
          <h2 id="tm-title">Travel Map</h2>

          <div class="tm-header-actions">
            <button id="tm-close"
                    class="project-map-close"
                    type="button"
                    aria-label="Close">&times;</button>
          </div>
        </div>

        <div class="tm-main-layout">
          <div class="tm-globe-wrap">
            <div id="tm-globe"></div>
            <div id="tm-loading" class="tm-loading">Loading 3D globe…</div>
          </div>

          <aside class="tm-sidebar">
            <div class="tm-geography">
              <h3 id="tm-geography-title">Geography</h3>

              <div class="tm-stats">
                <div class="tm-stat tm-stat-visited">
                  <span class="tm-stat-name">
                    <input class="tm-category-filter" id="tm-filter-visited"
                           type="checkbox" checked
                           aria-label="Visited filter">
                    <span class="tm-stat-color" aria-hidden="true"></span>
                    <span id="tm-visited-label">Visited</span>
                  </span>
                  <b id="tm-visited-count">0</b>
                </div>

                <div class="tm-stat tm-stat-lived">
                  <span class="tm-stat-name">
                    <input class="tm-category-filter" id="tm-filter-lived"
                           type="checkbox" checked
                           aria-label="Lived filter">
                    <span class="tm-stat-color" aria-hidden="true"></span>
                    <span id="tm-lived-label">Lived</span>
                  </span>
                  <b id="tm-lived-count">0</b>
                </div>

                <div class="tm-stat tm-stat-want">
                  <span class="tm-stat-name">
                    <input class="tm-category-filter" id="tm-filter-want"
                           type="checkbox" checked
                           aria-label="Want filter">
                    <span class="tm-stat-color" aria-hidden="true"></span>
                    <span id="tm-want-label">Want to visit</span>
                  </span>
                  <b id="tm-want-count">0</b>
                </div>
              </div>
            </div>

            ${showFullscreenButton ? `
              <label class="project-map-grouping-control tm-rotation-control" for="tm-stop-rotation">
                <input id="tm-stop-rotation"
                       type="checkbox"
                       aria-label="Stop rotation">
                <span id="tm-stop-rotation-label">Stop rotation</span>
              </label>

              <button id="tm-show-all"
                      class="cv-link tm-fullscreen-button"
                      type="button">Show all</button>

              <button id="tm-fullscreen"
                      class="cv-link tm-fullscreen-button"
                      type="button">Full screen</button>
            ` : ''}
          </aside>
        </div>

        <div class="project-map-footer tm-footer">
          <div class="tm-country-info">
            <strong id="tm-country-name">Select a country</strong>
            <span id="tm-country-status"></span>
            <small id="tm-note"></small>
          </div>
        </div>

      </section>`;

    document.body.appendChild(modal);
  }

  function resizeGlobe() {
    if (!globe) return;

    const host = $("#tm-globe");
    if (host && host.clientWidth && host.clientHeight) {
      globe.width(host.clientWidth).height(host.clientHeight);
    }
  }

  function buildCountryLabels() {
    const coordinates = DATA.coordinates || {};

    return Object.entries(coordinates)
      .map(([name, position]) => {
        if (!position) return null;

        const lat = Number(position.lat);
        const lng = Number(position.lng);

        if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

        return { name, lat, lng };
      })
      .filter(Boolean);
  }

  function updateCountryLabelStyles() {
    document.querySelectorAll(".tm-country-label").forEach(element => {
      const text = element.querySelector(".tm-country-label-text");
      if (!text) return;

      const active = text.textContent === selectedCountryName;
      const hovered = text.textContent === hoveredCountryName;
      text.style.fontWeight = active || hovered ? "800" : "600";
      text.style.fontSize = active ? "14px" : hovered ? "13px" : "12px";
      text.style.color = active ? "#ffffff" : hovered ? "#f5d76e" : "#eaf2f8";
    });
  }

  function selectCountry(feature) {
    const name = feature?.properties?.name || "Country";
    const status = countryStatus(name);
    const labels = translations();

    selectedCountryName = name;
    refreshCountryHighlight();
    updateCountryLabelStyles();

    $("#tm-country-name").textContent = name;
    $("#tm-country-status").textContent =
      status === "neutral" ? "" : ` · ${labels[status]}`;
  }

  async function initGlobe() {
    if (loadingPromise) return loadingPromise;

    loadingPromise = (async () => {
      const loading = $("#tm-loading");
      loading.hidden = false;
      loading.textContent = translations().loading;

      await loadScript("https://unpkg.com/topojson-client@3", () => !!window.topojson);
      await loadScript("https://unpkg.com/globe.gl", () => typeof window.Globe === "function");

      const response = await fetch(
        "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"
      );

      if (!response.ok) {
        throw new Error("Could not load country boundaries.");
      }

      const topology = await response.json();
      const features = topojson.feature(
        topology,
        topology.objects.countries
      ).features;

      const host = $("#tm-globe");
      const labels = buildCountryLabels();

      globe = Globe()(host)
        .width(host.clientWidth || 900)
        .height(host.clientHeight || 600)
        .backgroundColor("#080d14")
        .showAtmosphere(true)
        .atmosphereColor("#8ab6d6")
        .atmosphereAltitude(0.12)

        // No satellite imagery or terrain texture: country polygons
        // are drawn directly on the plain globe surface.
        .polygonsData(features)
        .polygonCapColor(feature => COLORS[displayedCountryStatus(feature.properties.name)])
        .polygonSideColor(() => "rgba(90,110,130,0.12)")
        .polygonStrokeColor(() => "#65717c")
        .polygonAltitude(countryPolygonAltitude)
        .onPolygonHover(feature => {
          hoveredCountryName = feature?.properties?.name || null;
          refreshCountryHighlight();
          updateCountryLabelStyles();
        })

        // Country names and round markers use Globe.gl HTML elements.
        .htmlElementsData(labels)
        .htmlLat(item => item.lat)
        .htmlLng(item => item.lng)
        .htmlAltitude(0.018)
        .htmlElement(item => {
          const wrapper = document.createElement("div");
          wrapper.className = "tm-country-label";
          wrapper.style.cssText =
            "display:flex;flex-direction:column;align-items:center;gap:3px;" +
            "pointer-events:none;white-space:nowrap;transform:translate(-50%,-50%);" +
            "font-family:Arial,sans-serif;text-shadow:0 1px 3px #000,0 0 5px #000;";

          const dot = document.createElement("span");
          dot.className = "tm-country-label-dot";
          dot.style.cssText =
            "display:block;width:7px;height:7px;border-radius:50%;" +
            "background:#fff;border:1px solid #26313a;box-shadow:0 0 3px #000;";

          const text = document.createElement("span");
          text.className = "tm-country-label-text";
          text.textContent = item.name;
          text.style.cssText =
            "display:block;font-size:12px;font-weight:600;color:#eaf2f8;";

          wrapper.append(dot, text);
          return wrapper;
        })
        .onPolygonClick(selectCountry);

      const controls = globe.controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.35;
      controls.enableDamping = true;

      // Mobile pinch zoom: spreading fingers zooms in, pinching fingers
      // together zooms out. Disable OrbitControls' built-in touch zoom
      // on touch devices to avoid conflicting zoom directions.
      // Detect the primary input method. Do not classify a desktop/laptop
      // with a touchscreen as mobile when a mouse is the primary pointer.
      const isTouchDevice =
        window.matchMedia("(pointer: coarse)").matches;

      // Keep wheel zoom enabled for mouse users, including touchscreen laptops.
      // The custom pinch handler is used only when the primary pointer is coarse.
      controls.enableZoom = true;

      if (isTouchDevice) {
        host.style.touchAction = "none";

        let pinchStartDistance = 0;
        let pinchStartAltitude = 0;

        const getTouchDistance = touches => {
          const dx = touches[0].clientX - touches[1].clientX;
          const dy = touches[0].clientY - touches[1].clientY;
          return Math.hypot(dx, dy);
        };

        host.addEventListener("touchstart", event => {
          if (event.touches.length === 2) {
            event.preventDefault();
            pinchStartDistance = getTouchDistance(event.touches);
            pinchStartAltitude = globe.pointOfView().altitude;
          }
        }, { passive: false });

        host.addEventListener("touchmove", event => {
          if (event.touches.length !== 2 || !pinchStartDistance) return;

          event.preventDefault();
          const currentDistance = getTouchDistance(event.touches);
          const scale = currentDistance / pinchStartDistance;
          const nextAltitude = Math.max(
            0.04,
            Math.min(8, pinchStartAltitude / scale)
          );

          globe.pointOfView({ altitude: nextAltitude }, 0);
        }, { passive: false });

        const resetPinch = () => {
          pinchStartDistance = 0;
          pinchStartAltitude = 0;
        };

        host.addEventListener("touchend", resetPinch, { passive: true });
        host.addEventListener("touchcancel", resetPinch, { passive: true });
      }

      // Category filters only change map coloring; country statistics remain unchanged.
      ["visited", "lived", "want"].forEach(category => {
        const checkbox = $(`#tm-filter-${category}`);
        if (!checkbox) return;

        checkbox.checked = categoryFilters[category];
        checkbox.addEventListener("change", () => {
          categoryFilters[category] = checkbox.checked;
          globe.polygonCapColor(feature =>
            COLORS[displayedCountryStatus(feature.properties.name)]
          );
        });
      });

      // Checkbox pauses/resumes automatic globe rotation.
      const stopRotationCheckbox = $("#tm-stop-rotation");
      if (stopRotationCheckbox) {
        const stopRotationLabel = $("#tm-stop-rotation-label");

        // Unchecked: globe rotates, offer to stop it.
        // Checked: globe is stopped, offer to resume rotation.
        const updateRotationLabel = () => {
          const labels = translations();
          stopRotationLabel.textContent = stopRotationCheckbox.checked
            ? labels.resumeRotation
            : labels.stopRotation;
        };

        stopRotationCheckbox.checked = false;
        updateRotationLabel();

        stopRotationCheckbox.addEventListener("change", () => {
          globe.controls().autoRotate = !stopRotationCheckbox.checked;
          updateRotationLabel();
        });
      }

      loading.hidden = true;
      initialized = true;

      window.addEventListener("resize", resizeGlobe);
      requestAnimationFrame(resizeGlobe);
    })();

    try {
      await loadingPromise;
    } catch (error) {
      loadingPromise = null;
      throw error;
    }
  }

  function showWholeGlobe() {
    if (!globe) return;

    // Return to a centered, wide view that shows the complete globe.
    globe.pointOfView({ lat: 20, lng: 0, altitude: 2.5 }, 900);
  }

  function updateFullscreenButton() {
    const button = $("#tm-fullscreen");
    const windowElement = $(".travel-map-window");
    if (!button || !windowElement) return;

    const labels = translations();
    button.textContent = document.fullscreenElement === windowElement
      ? labels.exitFullscreen
      : labels.fullscreen;
  }

  async function toggleFullscreen() {
    const windowElement = $(".travel-map-window");
    if (!windowElement) return;

    try {
      if (document.fullscreenElement === windowElement) {
        await document.exitFullscreen();
      } else if (windowElement.requestFullscreen) {
        await windowElement.requestFullscreen();
      }
    } catch (error) {
      console.warn("Travel Map fullscreen failed:", error);
    }

    updateFullscreenButton();
    requestAnimationFrame(resizeGlobe);
  }

  function openMap() {
    const modal = $("#travel-map-modal");
    modal.hidden = false;
    document.body.classList.add("travel-map-open");

    updateLabels();

    if (!initialized) {
      initGlobe().catch(error => {
        console.error("Travel Map initialization failed:", error);
        const loading = $("#tm-loading");
        loading.hidden = false;
        loading.textContent = translations().loadError;
        console.error("Travel Map initialization failed:", error);
      });
    } else {
      requestAnimationFrame(resizeGlobe);
    }
  }

  async function closeMap() {
    const modal = $("#travel-map-modal");
    const windowElement = $(".travel-map-window");

    if (document.fullscreenElement === windowElement) {
      try {
        await document.exitFullscreen();
      } catch (error) {
        console.warn("Travel Map fullscreen exit failed:", error);
      }
    }

    modal.hidden = true;
    document.body.classList.remove("travel-map-open");
  }

  function bind() {
    document.addEventListener("click", event => {
      const target = event.target;
      const trigger = target instanceof Element
        ? target.closest("[data-travel-map-open]")
        : null;

      if (trigger) {
        event.preventDefault();
        openMap();
      }
    });

    $("#tm-close").addEventListener("click", closeMap);

    const showAllButton = $("#tm-show-all");
    if (showAllButton) {
      showAllButton.addEventListener("click", showWholeGlobe);
    }

    const fullscreenButton = $("#tm-fullscreen");
    if (fullscreenButton) {
      fullscreenButton.addEventListener("click", toggleFullscreen);

      document.addEventListener("fullscreenchange", () => {
        updateFullscreenButton();
        requestAnimationFrame(resizeGlobe);
      });
    }

    $("#travel-map-modal").addEventListener("click", event => {
      if (event.target === $("#travel-map-modal")) closeMap();
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !$("#travel-map-modal").hidden) {
        closeMap();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    createModal();
    bind();
    updateLabels();
  });
})();
