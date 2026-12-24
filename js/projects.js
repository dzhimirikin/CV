/* ====================================================== 
   PROJECTS & GALLERY MODULE
   Handles projects selection, gallery filtering, and
   all project-related buttons with multilingual support
====================================================== */
document.addEventListener('DOMContentLoaded', () => {

    /* ==============================
       DOM Elements
    ============================== */
    const projectCards     = document.querySelectorAll('.card.project');

    const projectOrder = "000_STAIR,001_IL,002_KR,003_BY,004_LAKHTA,005_SILLA,006_MUHU,007_NRG,008_NEK,009_NEL,011_LAAGRI,020_JPCO,010_ML,012_MERCEDES,013_GREENFL,014_KASTANI,015_TLT,016_LAT,017_JMETK,018_PCOOP,019_ERRTM";

    /* ==============================
       Apply manual project order
    ============================== */

    const projectsContainer = projectCards[0]?.parentElement;

    if (projectsContainer && projectOrder.trim()) {

        const orderedIds = projectOrder
            .split(',')
            .map(id => id.trim())
            .filter(Boolean);

        const cardsById = new Map(
            Array.from(projectCards).map(card => [
                card.dataset.project,
                card
            ])
        );

        const orderedCards = [];
        const addedIds = new Set();

        orderedIds.forEach(id => {
            const card = cardsById.get(id);

            if (card && !addedIds.has(id)) {
                orderedCards.push(card);
                addedIds.add(id);
            }
        });

        projectCards.forEach(card => {
            if (!addedIds.has(card.dataset.project)) {
                orderedCards.push(card);
            }
        });

        orderedCards.forEach(card => {
            projectsContainer.appendChild(card);
        });
    }

/* ==============================
   Project paragraph markers
============================== */

const lang = document.documentElement.lang;


/* ==============================
   PROJECT COUNTRIES
============================== */

const projectCountries = {
    ru: {
        Estonia: "Эстония",
        Finland: "Финляндия",
        Russia: "Россия"
    },

    en: {
        Estonia: "Estonia",
        Finland: "Finland",
        Russia: "Russia"
    },

    et: {
        Estonia: "Eesti",
        Finland: "Soome",
        Russia: "Venemaa"
    }
};

const countryDictionary =
    projectCountries[lang] || projectCountries.en;



/* ==============================
   PROJECT CATEGORIES
============================== */

const projectCategories = {
    ru: {
        1: { name: "Коммерческие", color: "#FF0000" },
        2: { name: "Общественные", color: "#FF7F00" },
        3: { name: "Жилые", color: "#FFFF00" },
        4: { name: "Спортивные", color: "#00A651" },
        5: { name: "Индивидуальные", color: "#0000FF" },
        6: { name: "Прочие", color: "#4B0082" },
        7: { name: "Стеклянные конструкции", color: "#8B00FF" }
    },

    en: {
        1: { name: "Commercial", color: "#FF0000" },
        2: { name: "Public", color: "#FF7F00" },
        3: { name: "Residential", color: "#FFFF00" },
        4: { name: "Sports", color: "#00A651" },
        5: { name: "Individual", color: "#0000FF" },
        6: { name: "Other", color: "#4B0082" },
        7: { name: "Glass structures", color: "#8B00FF" }
    },

    et: {
        1: { name: "Ärihooned", color: "#FF0000" },
        2: { name: "Ühiskondlikud hooned", color: "#FF7F00" },
        3: { name: "Eluhooned", color: "#FFFF00" },
        4: { name: "Spordihooned", color: "#00A651" },
        5: { name: "Individuaalsed", color: "#0000FF" },
        6: { name: "Muud", color: "#4B0082" },
        7: { name: "Klaaskonstruktsioonid", color: "#8B00FF" }
    }
};

const categoryDictionary =
    projectCategories[lang] || projectCategories.en;


const labels = {
    ru: ["Особенности проекта", "Роль"],
    en: ["Project features", "Role"],
    et: ["Projekti eripärad", "Roll"]
};

projectCards.forEach(card => {

    let firstMarkerFound = false;

    card.querySelectorAll("p").forEach(p => {

        const text = p.textContent.trim();

        labels[lang]?.forEach(label => {

            if (text.startsWith(label)) {

                p.classList.add("project-marker");

                /* делаем ключевое слово полужирным */
                p.innerHTML = p.innerHTML.replace(label, `<strong>${label}</strong>`);

                if (!firstMarkerFound) {
                    p.classList.add("marker-start");
                    firstMarkerFound = true;
                }

            }

        });

    });

});
   
    /* ==============================
       Profile Logos (auto from data attributes)
    ============================== */

    const profileLogos = {

        "Schüco": "schuco.png",
        "Reynaers": "reynaers.png",
        "Aluprof": "aluprof.png",
        "Alutech": "alutech.png",
        "ALMO": "almo.png",
        "Custom": "custom.png",
        "Ruukki": "ruukki.png",
        "NBK": "nbk.png"

    };


    projectCards.forEach(card => {

        const prof1 = card.dataset.prof_1;
        const prof2 = card.dataset.prof_2;
        const prof3 = card.dataset.prof_3;

        const systemsBlock = document.createElement('div');
        systemsBlock.className = 'project-systems';

        [prof1, prof2, prof3].forEach(system => {

            if (system && system !== "0") {

            const logoFile = profileLogos[system];

            if (!logoFile) return;

            const img = document.createElement('img');

            img.src = `LinksLogo/${logoFile}`;
            img.alt = system;

            systemsBlock.appendChild(img);
            }

        });

        const firstImg = card.querySelector('img');

        if (firstImg)
            card.insertBefore(systemsBlock, firstImg);

    });
    const galleryImages    = document.querySelectorAll('#gallery .gallery a');
    const gallerySection   = document.getElementById('gallery');

    const showAllBtn       = document.getElementById('showAllProjectsBtn');
    const backToProjectBtn = document.getElementById('backToProjectBtn');
    const videoBtn         = document.getElementById('videoBtn');
    const videoMenu = document.getElementById('videoMenu');
    const googleMapBtn     = document.getElementById('googleMapBtn');
    const historyBtn       = document.getElementById('historyBtn');
    const sitePhotosBtn    = document.getElementById('sitePhotosBtn');
    const companySiteBtn   = document.getElementById('companySiteBtn');
    const companyMenu      = document.getElementById('companyMenu');
    const companyWebsiteLink = document.getElementById('companyWebsiteLink');
    const companyInfoLink    = document.getElementById('companyInfoLink');
    const profileSiteBtn   = document.getElementById('profileSiteBtn');

    const yearFilter       = document.getElementById('yearFilter');
    const profileFilter    = document.getElementById('profileFilter');
    const companyFilter    = document.getElementById('companyFilter');

    const showProjectCardsCheckbox = document.getElementById('showProjectCards');
    const showProjectCardsLabel = showProjectCardsCheckbox?.closest('label')?.querySelector('span');

    const yearCombo        = document.querySelector('.filter-item:first-child .combo-row');
    const companyCombo     = document.querySelector('.company-row .combo-row');

    /* ===== NEW ===== */
    const projectsCounter  = document.getElementById('projectsCounter');

    let currentProjectCard = null;
    let lastFocusedProject = null;
    let showingAll = false;
    let showProjectCards = false;
    let filtersWereActive = false;
    let showProjectCardsBeforeFilter = showProjectCards;

    /* ==============================
       SCROLL SPEED SETTINGS
    ============================== */

    const SCROLL_TO_GALLERY = 800;
    const SCROLL_TO_PROJECT = 600;


    /* ==============================
       Multilingual Show All / Show Filtered
    ============================== */
    const showAllText      = showAllBtn.dataset.showAll || showAllBtn.textContent.trim();
    const showFilteredText = showAllBtn.dataset.showFiltered || 'Show filtered';

    /* ==============================
       Project History Links
    ============================== */
    const projectHistory = {
        "000_STAIR": 0,
        "001_IL": "https://ingmar.ru/en/forest",
        "002_KR": "https://ingmar.ru/en/k12",
        "003_BY": "https://www.skyscrapercity.com/threads/СПОРТКЛУБ-Явара-Нева-пocтpoен.1338207/",
        "004_LAKHTA": "https://www.skyscrapercity.com/threads/Лахта-центр-462м-87э-пocтpoен.1338788/?post_id=74066229#post-74066229",
        "005_SILLA": 0,
        "006_MUHU": 0,
        "007_NRG": 0,
        "008_NEK": "https://www.threeplusone.ee/work/narva-estonian-school/",
        "009_NEL": "https://www.threeplusone.ee/work/narva-estonian-kindergarten/",
        "010_ML": 0,
        "011_LAAGRI": 0,
        "012_MERCEDES": 0,
        "013_GREENFL": 0,
        "014_KASTANI": "https://www.kastanikolmnurk.ee/",
        "015_TLT": 0,
        "016_LAT": 0,
        "017_JMETK": 0,
        "018_PCOOP": 0,
        "019_ERRTM": "https://www.skyscrapercity.com/threads/tallinn-err-s-new-tv-building-err-i-uus-telemaja-u-c.2431574/?post_id=191686222#post-191686222"
    };


    /* ==============================
       Mark projects with history
    ============================== */

    projectCards.forEach(card => {

        const id = card.dataset.project;

        if (projectHistory[id] && projectHistory[id] !== 0) {
            card.classList.add("has-history");
        }

    });

    /* ==============================
       Video Links
    ============================== */
    const projectVideo = {
        "000_STAIR": 0,

        "001_IL": [
            {
                title: "Ingmar Arch video",
                url: "https://drive.google.com/file/d/1P5N27OUiKsPKOYTi01UWlhSXRNohLcGE/view?usp=sharing"
            }
        ],

        "002_KR": [
            {
                title: "Ingmar Arch video",
                url: "https://drive.google.com/file/d/1tIqpg_TVqx3Yu2GuTW2yF_Y51ohHp_mb/view?usp=sharing"
            }
        ],

        "003_BY": [
            {
                title: "Ingmar Arch video",
                url: "https://drive.google.com/file/d/1GvoF-6E10CFrEojiPkfNwNTajDZVA-FV/view?usp=sharing"
            }
        ],

        "004_LAKHTA": [
            {
                title: "Lakhta MFB video_RUS",
                url: "https://drive.google.com/file/d/1Iza_s50vTrs9sQGQUOUTjEMQmNGOXKT1/view?usp=sharing"
            },
            {
                title: "Lakhta MFB video_ENG",
                url: "https://drive.google.com/file/d/1ZkC3gKz66a9pUSU5cKCXKK5CGo3ACxbG/view?usp=sharing"
            }
        ],

        "005_SILLA": 0,
        "006_MUHU": [
            {
                title: "Muhu Maja video",
                url: "006_MUHU/006_MUHU_01.mp4"
            }
        ],
        "007_NRG": 0,
        "008_NEK": 0,
        "009_NEL": 0,
        "010_ML": 0,
        "011_LAAGRI": 0,
        "012_MERCEDES": 0,
        "013_GREENFL": 0,

        "014_KASTANI": [
            {
                title: "Dorpat video, 09.02.2026",
                url: "014_KASTANI/014_KASTANI_01 (720).mp4"
            },

            {
                title: "Dorpat video, 07.04.2026",
                url: "014_KASTANI/014_KASTANI_02.mp4"
            }
        ],

        "015_TLT": 0,
        "016_LAT": 0,
        "017_JMETK": 0,
        "018_PCOOP": 0,

        "019_ERRTM": [
            {
                title: "ERR video",
                url: "https://vod.err.ee/file/etvvideod/1b1d87ef7976422c0e8441468c86da58.mp4"
            }
        ]
    };


/* ==============================
   PROJECT MAP DATA
============================== */

function getMapProjects() {

    return Array.from(projectCards)
        .map(card => {

            const lat = Number(card.dataset.lat);
            const lng = Number(card.dataset.lng);

              return {
                  id: card.dataset.project,
                  name: card.querySelector('h3')?.textContent.trim() || '',
                  country: card.dataset.country || '',
                  lat,
                  lng,
                  card
              };

        })
        .filter(project =>
            Number.isFinite(project.lat) &&
            Number.isFinite(project.lng) &&
            project.lat !== 0 &&
            project.lng !== 0
        );

}


/* ==============================
   PROJECT MAP — FILTERS
   DESKTOP ONLY (1025px+)
============================== */

const projectMapFilterStorageKey = 'projectMapFilters';

let projectMapFilterState = {
    countries: {},
    categories: {}
};


/* ---------- LOAD FILTER STATE ---------- */

function loadProjectMapFilterState() {

    try {
        const saved = sessionStorage.getItem(
            projectMapFilterStorageKey
        );

        if (saved) {
            const parsed = JSON.parse(saved);

            projectMapFilterState = {
                countries: parsed.countries || {},
                categories: parsed.categories || {}
            };
        }

    } catch (error) {
        console.warn('Project Map filters: state load failed.');
    }

}


/* ---------- SAVE FILTER STATE ---------- */

function saveProjectMapFilterState() {

    sessionStorage.setItem(
        projectMapFilterStorageKey,
        JSON.stringify(projectMapFilterState)
    );

}


/* ---------- CHECK FILTER STATE ---------- */

function isProjectMapCountryEnabled(country) {
    return projectMapFilterState.countries[country] !== false;
}

function isProjectMapCategoryEnabled(categoryId) {
    return projectMapFilterState.categories[categoryId] !== false;
}


/* ---------- RENDER COUNTRY FILTERS ---------- */

function updateProjectMapCountries() {

    if (!window.matchMedia('(min-width: 1025px)').matches) return;

    const container =
        document.getElementById('projectMapCountries');

    if (!container) return;

    container.innerHTML = '';

    const countryCounts = {};

    getMapProjects().forEach(project => {

        const country = project.country;

        if (!country) return;

        countryCounts[country] =
            (countryCounts[country] || 0) + 1;

    });

    Object.entries(countryCounts)
        .sort((a, b) => b[1] - a[1])
        .forEach(([country, count]) => {

            const row = document.createElement('label');
            row.className = 'project-map-country-item';

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = isProjectMapCountryEnabled(country);

            checkbox.addEventListener('change', () => {

                projectMapFilterState.countries[country] =
                    checkbox.checked;

                saveProjectMapFilterState();
                applyProjectMapFilters();
                updateProjectMapFilterCounts();

            });

            const name = document.createElement('span');
            name.className = 'project-map-country-name';
            name.textContent =
                countryDictionary[country] || country;

            const number = document.createElement('span');
            number.className = 'project-map-country-count';
            number.dataset.country = country;
            number.textContent = count;

            row.appendChild(checkbox);
            row.appendChild(name);
            row.appendChild(number);

            container.appendChild(row);

        });

}


/* ---------- RENDER CATEGORY FILTERS ---------- */

function updateProjectMapCategories() {

    if (!window.matchMedia('(min-width: 1025px)').matches) return;

    const container =
        document.getElementById('projectMapCategoryFilters');

    if (!container) return;

    container.innerHTML = '';

    const categoryCounts = {};

    getMapProjects().forEach(project => {

        const categoryId = project.card.dataset.category;

        if (!categoryId || !categoryDictionary[categoryId]) return;

        categoryCounts[categoryId] =
            (categoryCounts[categoryId] || 0) + 1;

    });

    Object.entries(categoryCounts)
        .sort((a, b) => Number(a[0]) - Number(b[0]))
        .forEach(([categoryId, count]) => {

            const category = categoryDictionary[categoryId];

            const row = document.createElement('label');
            row.className = 'project-map-category-item';

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = isProjectMapCategoryEnabled(categoryId);

            checkbox.addEventListener('change', () => {

                projectMapFilterState.categories[categoryId] =
                    checkbox.checked;

                saveProjectMapFilterState();
                applyProjectMapFilters();
                updateProjectMapFilterCounts();

            });

            const name = document.createElement('span');
            name.className = 'project-map-category-name';
            name.textContent = category.name;


            const colorLegend = document.createElement('span');
            colorLegend.className = 'project-map-category-color';
            colorLegend.style.backgroundColor = category.color;


            const number = document.createElement('span');
            number.className = 'project-map-category-count';
            number.dataset.category = categoryId;
            number.textContent = count;

            row.appendChild(checkbox);
            row.appendChild(name);
            row.appendChild(colorLegend);
            row.appendChild(number);

            container.appendChild(row);

        });

}


/* ---------- UPDATE COUNTERS ---------- */

function updateProjectMapFilterCounts() {

    const projects = getMapProjects();

    document.querySelectorAll(
        '.project-map-country-count'
    ).forEach(element => {

        const country = element.dataset.country;

        const count = projects.filter(project =>
            project.country === country &&
            isProjectMapCategoryEnabled(
                project.card.dataset.category
            )
        ).length;

        element.textContent = count;

    });


    document.querySelectorAll(
        '.project-map-category-count'
    ).forEach(element => {

        const categoryId = element.dataset.category;

        const count = projects.filter(project =>
            project.card.dataset.category === categoryId &&
            isProjectMapCountryEnabled(project.country)
        ).length;

        element.textContent = count;

    });

}


/* ---------- APPLY FILTERS TO MARKERS ---------- */

function applyProjectMapFilters() {

    if (!projectMapCluster || !projectMapUngroupedLayer) return;

    projectMapCluster.clearLayers();
    projectMapUngroupedLayer.clearLayers();

    const targetLayer = projectMapUngrouped
    ? projectMapUngroupedLayer
    : projectMapCluster;


    const desktopMode =
        window.matchMedia('(min-width: 1025px)').matches;

    getMapProjects().forEach(project => {

        const marker = projectMapMarkers.get(project.id);

        if (!marker) return;

        /* Country and category filters */

        const geographyMatch = !desktopMode || (
            isProjectMapCountryEnabled(project.country) &&
            isProjectMapCategoryEnabled(
                project.card.dataset.category
            )
        );

        /* Timeline filter */

        const years = (project.card.dataset.years || '')
            .split(',')
            .map(year => Number(year.trim()))
            .filter(year => Number.isInteger(year));

        let timelineMatch = true;

        if (desktopMode) {

            if (projectTimelineMode === 'before') {

                if (projectMapAnimationPlaying) {

                    const appearancePosition =
                        projectTimelineAppearance.get(project.id);

                    timelineMatch =
                        appearancePosition !== undefined &&
                        appearancePosition <= projectTimelineYear;

                } else {

                    timelineMatch = years.some(
                        year => year <= projectTimelineYear
                    );

                }

            } else if (projectTimelineMode === 'exact') {

               timelineMatch = years.includes(projectTimelineYear);

            }

        }

        /* Add marker if all active filters match */

        if (geographyMatch && timelineMatch) {
            targetLayer.addLayer(marker);
        }

    });

    updateProjectMapShowAllButton();
    updateProjectTimelineCounter();

}


/* ---------- TIMELINE COUNTER ---------- */

function updateProjectTimelineCounter() {

    if (!projectMapTimelineControls) return;

    const counter =
        projectMapTimelineControls.querySelector(
            '.project-map-timeline-counter'
        );

    if (!counter) return;

    const projects = getMapProjects();

    const visibleCount = projects.filter(project => {

        const geographyMatch =
            isProjectMapCountryEnabled(project.country) &&
            isProjectMapCategoryEnabled(
                project.card.dataset.category
            );

        const years = (project.card.dataset.years || '')
            .split(',')
            .map(year => Number(year.trim()))
            .filter(year => Number.isInteger(year));

        let timelineMatch = true;

        if (projectTimelineMode === 'before') {
            timelineMatch = years.some(
                year => year <= projectTimelineYear
            );
        }

        if (projectTimelineMode === 'exact') {
            timelineMatch = years.includes(projectTimelineYear);
        }

        return geographyMatch && timelineMatch;

    }).length;

    counter.textContent =
        `${timelineText.shown}: ${visibleCount} / ${projects.length}`;
}



/* ---------- SHOW ALL ACTIVE MAP PROJECTS ---------- */

function getActiveMapProjects() {

    return getMapProjects().filter(project =>
        isProjectMapCountryEnabled(project.country) &&
        isProjectMapCategoryEnabled(
            project.card.dataset.category
        )
    );

}


function updateProjectMapShowAllButton() {

    if (!projectMapShowAllBtn) return;

    projectMapShowAllBtn.disabled =
        getActiveMapProjects().length === 0;

}


function fitProjectMapToActiveProjects() {

    if (!projectMap ||
        !window.matchMedia('(min-width: 1025px)').matches) {
        return;
    }

    const activeProjects = getActiveMapProjects();

    if (activeProjects.length === 0) return;

    const bounds = L.latLngBounds(
        activeProjects.map(project => [
            project.lat,
            project.lng
        ])
    );

    if (activeProjects.length === 1) {

        projectMap.setView(
            [
                activeProjects[0].lat,
                activeProjects[0].lng
            ],
            12
        );

    } else {

        projectMap.fitBounds(bounds, {
            padding: [40, 40],
            maxZoom: 12
        });

    }

}



/* ---------- INITIALIZE FILTERS ---------- */

loadProjectMapFilterState();

/* ==============================
   PROJECT MAP — STATE
============================== */

const projectMapModal =
    document.getElementById('projectMapModal');

const openProjectMapBtn =
    document.getElementById('openProjectMapBtn');

/* ---------- RESET SELECTED PROJECT BUTTON ---------- */

const resetSelectedProjectBtn = document.createElement('button');

resetSelectedProjectBtn.type = 'button';
resetSelectedProjectBtn.className = 'combo-reset project-selection-reset';
resetSelectedProjectBtn.disabled = true;

const resetButtonLabels = {
    ru: 'Сбросить выбранный проект',
    en: 'Clear selected project',
    et: 'Tühista valitud projekt'
};

const currentLang =
    (document.documentElement.lang || 'en').slice(0, 2);

resetSelectedProjectBtn.title =
    resetButtonLabels[currentLang] || resetButtonLabels.en;

resetSelectedProjectBtn.setAttribute(
    'aria-label',
    resetSelectedProjectBtn.title
);

resetSelectedProjectBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg"
         fill="none"
         viewBox="0 0 24 24"
         stroke="currentColor">
        <path stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"/>
    </svg>
`;

openProjectMapBtn?.insertAdjacentElement(
    'afterend',
    resetSelectedProjectBtn
);

const closeProjectMapBtn =
    document.getElementById('closeProjectMapBtn');

const projectMapCanvas =
    document.getElementById('projectMapCanvas');

let projectMap = null;
let projectMapMarkers = new Map();
let projectMapCluster = null;
let projectMapUngroupedLayer = null;
let projectMapBounds = null;
let projectMapShowAllBtn = null;
let projectMapFullscreenBtn = null;


/* ---------- PROJECT MAP GROUPING STATE ---------- */

const projectMapGroupingStorageKey = 'projectMapUngrouped';

let projectMapUngrouped =
    sessionStorage.getItem(projectMapGroupingStorageKey) === 'true';

const projectMapWindow =
    document.querySelector('.project-map-window');

let savedMapView = null;

let projectMapFullscreenListenerAdded = false;

/* ---------- PROJECT MAP ANIMATION ---------- */

let projectMapAnimationTimer = null;
let projectMapAnimationPlaying = false;

const projectMapAnimationInterval = 2000;

/* ---------- 3D PIN ROTATION ---------- */

let projectMapPinRotationFrame = null;
let projectMapPinRotationStart = null;

function animateProjectMapPins(timestamp) {

    if (projectMapPinRotationStart === null) {
        projectMapPinRotationStart = timestamp;
    }

    const elapsed = timestamp - projectMapPinRotationStart;
    const angle = (elapsed / 6000 * 360) % 360;

    projectMapMarkers.forEach(marker => {

        const markerElement = marker.getElement();

        const pin = markerElement?.querySelector(
            '.project-map-pin-3d'
        );

        if (pin) {
            pin.style.transform =
                `perspective(220px) rotateY(${angle}deg)`;
        }

    });

    projectMapPinRotationFrame =
        requestAnimationFrame(animateProjectMapPins);
}

function startProjectMapPinRotation() {

    if (projectMapPinRotationFrame !== null) return;

    projectMapPinRotationStart = null;

    projectMapPinRotationFrame =
        requestAnimationFrame(animateProjectMapPins);
}

function stopProjectMapPinRotation() {

    if (projectMapPinRotationFrame !== null) {
        cancelAnimationFrame(projectMapPinRotationFrame);
    }

    projectMapPinRotationFrame = null;
}

/* ==========================================
   PROJECT MAP — TIMELINE UI
   DESKTOP ONLY
========================================== */

const projectMapTimeline =
    document.getElementById('projectMapTimeline');

const projectMapTimelineControls =
    projectMapTimeline?.querySelector(
        '.project-map-timeline-controls'
    );

const projectMapTimelineSlider =
    projectMapTimeline?.querySelector(
        '.project-map-timeline-slider'
    );


/* Collect all years from project data */

const projectTimelineDataYears = [
    ...new Set(
        Array.from(projectCards).flatMap(card =>
            (card.dataset.years || '')
                .split(',')
                .map(year => Number(year.trim()))
                .filter(year => Number.isInteger(year))
        )
    )
].sort((a, b) => a - b);

const projectTimelineMin =
    projectTimelineDataYears[0] || 2012;

const projectTimelineMax =
    projectTimelineDataYears.at(-1) || 2026;

/* Generate continuous sequence of years */

const projectTimelineYears = projectTimelineDataYears.length
    ? Array.from(
        { length: projectTimelineMax - projectTimelineMin + 1 },
        (_, index) => projectTimelineMin + index
    )
    : [];

/* Initial state — all projects */

let projectTimelineMode = 'all';
let projectTimelineYear = projectTimelineMax;


/* ---------- PROJECT TIMELINE APPEARANCE SCHEDULE ---------- */

const projectTimelineAppearance = new Map();

const timelineProjectsByYear = new Map();

getMapProjects().forEach(project => {

    const firstYear = Number(
        (project.card.dataset.years || '').split(',')[0].trim()
    );

    if (!Number.isInteger(firstYear)) return;

    if (!timelineProjectsByYear.has(firstYear)) {
        timelineProjectsByYear.set(firstYear, []);
    }

    timelineProjectsByYear.get(firstYear).push(project.id);

});

timelineProjectsByYear.forEach((projectIds, year) => {

    const interval = 1 / projectIds.length;

    projectIds.forEach((projectId, index) => {

        projectTimelineAppearance.set(
            projectId,
            year + index * interval
        );

    });

});


/* Localized labels */

const timelineLabels = {
    ru: {
        title: 'Период проектов',
        before: 'До выбранного года',
        exact: 'Только выбранный год',
        all: 'Все проекты',
        shown: 'Показано'
    },
    en: {
        title: 'Project period',
        before: 'Up to selected year',
        exact: 'Selected year only',
        all: 'All projects',
        shown: 'Shown'
    },
    et: {
        title: 'Projektide periood',
        before: 'Kuni valitud aastani',
        exact: 'Ainult valitud aasta',
        all: 'Kõik projektid',
        shown: 'Näidatud'
    }
};

const timelineText =
    timelineLabels[lang] || timelineLabels.en;

/* Create timeline controls */

function createProjectTimelineUI() {

    if (
        !projectMapTimelineControls ||
        !projectMapTimelineSlider ||
        projectTimelineYears.length === 0
    ) {
        return;
    }

    projectMapTimelineControls.innerHTML = `
        <div class="project-map-timeline-title">
            ${timelineText.title}
        </div>

        <div class="project-map-timeline-buttons">

            <button type="button" data-mode="before">
                ${timelineText.before}
            </button>

            <button type="button" data-mode="exact">
                ${timelineText.exact}
            </button>

            <button type="button" data-mode="all">
                ${timelineText.all}
            </button>

            <button
                type="button"
                class="project-map-animation-button"
            >
                ${
                    {
                        ru: 'Анимация',
                        en: 'Animation',
                        et: 'Animatsioon'
                    }[lang] || 'Animation'
                }
            </button>

        </div>

        <div class="project-map-timeline-counter"></div>
    `;

    projectMapTimelineControls
        .querySelector('.project-map-animation-button')
        .addEventListener('click', event => {
            toggleProjectMapAnimation(event.currentTarget);
        });

    projectMapTimelineSlider.innerHTML = `
        <div class="project-map-timeline-year">
            ${projectTimelineYear}
        </div>

        <input
            type="range"
            class="project-map-year-range"
            min="${projectTimelineMin}"
            max="${projectTimelineMax}"
            step="1"
            value="${projectTimelineYear}"
        >

        <div class="project-map-timeline-ticks"></div>
    `;

    const range =
        projectMapTimelineSlider.querySelector(
            '.project-map-year-range'
        );

    /* Update slider progress */

    function updateTimelineProgress() {
        const progress =
            (Number(range.value) - projectTimelineMin) /
            (projectTimelineMax - projectTimelineMin) * 100;

        range.style.setProperty(
            '--timeline-progress',
            `${progress}%`
        );
    }

    updateTimelineProgress();

    const yearLabel =
        projectMapTimelineSlider.querySelector(
            '.project-map-timeline-year'
        );

    const ticks =
        projectMapTimelineSlider.querySelector(
            '.project-map-timeline-ticks'
        );

    projectTimelineYears.forEach((year, index) => {

        const tick = document.createElement('span');

        const position =
            (year - projectTimelineMin) /
            (projectTimelineMax - projectTimelineMin) * 100;

        tick.style.left = `${position}%`;
        tick.textContent = year;

        ticks.appendChild(tick);

    });

    range.addEventListener('input', () => {

        projectTimelineYear = Number(range.value);

        updateTimelineProgress();

        yearLabel.textContent = Math.floor(projectTimelineYear);

        applyProjectMapFilters();
        updateProjectTimelineCounter();

    });

    projectMapTimelineControls
        .querySelectorAll('[data-mode]')
        .forEach(button => {

            button.addEventListener('click', () => {

                projectTimelineMode = button.dataset.mode;

                updateProjectTimelineButtons();

                applyProjectMapFilters();
                updateProjectTimelineCounter();

            });

        });

    updateProjectTimelineButtons();

}

/* Update active button */

function updateProjectTimelineButtons() {

    if (!projectMapTimelineControls) return;

    projectMapTimelineControls
        .querySelectorAll('[data-mode]')
        .forEach(button => {

            button.classList.toggle(
                'active',
                button.dataset.mode === projectTimelineMode
            );

        });

}


/* ---------- TIMELINE ANIMATION ---------- */


/* ---------- TIMELINE ANIMATION ---------- */

function toggleProjectMapAnimation(button) {

    if (!button) return;

    const labels = {
        ru: {
            play: 'Анимация',
            pause: 'Пауза'
        },
        en: {
            play: 'Animation',
            pause: 'Pause'
        },
        et: {
            play: 'Animatsioon',
            pause: 'Paus'
        }
    };

    const text = labels[lang] || labels.en;

    /* Pause */

    if (projectMapAnimationPlaying) {

        cancelAnimationFrame(projectMapAnimationTimer);

        projectMapAnimationTimer = null;
        projectMapAnimationPlaying = false;

        button.textContent = text.play;

        return;
    }

    /* Start or resume */

    if (
        projectTimelineMode !== 'before' ||
        projectTimelineYear >= projectTimelineMax
    ) {
        projectTimelineYear = projectTimelineMin;
        projectTimelineMode = 'before';
    }

    const range = projectMapTimelineSlider.querySelector(
        '.project-map-year-range'
    );

    const yearLabel = projectMapTimelineSlider.querySelector(
        '.project-map-timeline-year'
    );

    if (!range || !yearLabel) return;

    /* Enable smooth slider movement */

    range.step = '0.01';

    let lastTimestamp = null;
    let lastDisplayedYear = Math.floor(projectTimelineYear);

    function updateTimelineDisplay() {

        range.value = projectTimelineYear;

        const displayedYear = Math.floor(
            projectTimelineYear + 0.000001
        );

        yearLabel.textContent = displayedYear;

        const progress =
            (projectTimelineYear - projectTimelineMin) /
            (projectTimelineMax - projectTimelineMin) * 100;

        range.style.setProperty(
            '--timeline-progress',
            `${progress}%`
        );

        /* Recalculate map only when a new year is reached */

        if (displayedYear !== lastDisplayedYear) {

            lastDisplayedYear = displayedYear;

            updateProjectTimelineButtons();
        }
    }

            updateTimelineDisplay();

            projectMapAnimationPlaying = true;

            applyProjectMapFilters();
            updateProjectTimelineButtons();

            button.textContent = text.pause;

    /* Smooth animation */

    function animateTimeline(timestamp) {

        if (!projectMapAnimationPlaying) return;

        if (lastTimestamp === null) {
            lastTimestamp = timestamp;
        }

        const elapsed = timestamp - lastTimestamp;
        lastTimestamp = timestamp;

        const previousTimelineYear = projectTimelineYear;

        projectTimelineYear +=
            elapsed / projectMapAnimationInterval;

        /* Add markers when their scheduled appearance time is reached */

        const markerAppearanceReached =
            [...projectTimelineAppearance.values()].some(position =>
                position > previousTimelineYear &&
                position <= projectTimelineYear
            );

        if (markerAppearanceReached) {
            applyProjectMapFilters();
        }
        if (projectTimelineYear >= projectTimelineMax) {

            projectTimelineYear = projectTimelineMax;

            updateTimelineDisplay();
            applyProjectMapFilters();

            cancelAnimationFrame(projectMapAnimationTimer);

            projectMapAnimationTimer = null;
            projectMapAnimationPlaying = false;

            button.textContent = text.play;

            return;
        }

        updateTimelineDisplay();

        projectMapAnimationTimer =
            requestAnimationFrame(animateTimeline);
    }

    projectMapAnimationTimer =
        requestAnimationFrame(animateTimeline);

}


/* Build UI once */

createProjectTimelineUI();

let mapSelectionActive = false;
let selectedMapProjectId = null;


    /* ==============================
       Utility Functions
    ============================== */

    function disableButton(btn) {
        if (!btn) return;
        btn.disabled = true;
        btn.classList.add('disabled');
        btn.onclick = null;
    }

    function enableButton(btn, clickHandler) {
        if (!btn) return;
        btn.disabled = false;
        btn.classList.remove('disabled');
        btn.onclick = clickHandler || null;
    }


    /* ==============================
       Company Warning
    ============================== */

    let companyWarningUrl = "";

    function showCompanyWarning(url) {

        const modal =
            document.getElementById('companyWarningModal');

        if (!modal) {
            window.open(url, '_blank');
            return;
        }

        companyWarningUrl = url;

        modal.classList.add('open');
    }


    function hasCompanyWarning() {

        /* Если выбран конкретный проект */
        if (currentProjectCard) {

            if (currentProjectCard.dataset.warning === "true") {
                return true;
            }

        }

        /* Если выбран фильтр компании */
        if (companyFilter) {

            const selectedCompany = companyFilter.value;

            if (selectedCompany !== "all") {

            return Array.from(projectCards).some(card =>
                card.dataset.companyId === selectedCompany &&
                card.dataset.warning === "true"
            );

            }

        }

        return false;
    }


    const companyWarningOk =
        document.getElementById('companyWarningOk');

    if (companyWarningOk) {

        companyWarningOk.addEventListener('click', () => {

            const modal =
                document.getElementById('companyWarningModal');

            if (modal) {
                modal.classList.remove('open');
            }

            if (companyWarningUrl) {
                window.open(companyWarningUrl, '_blank');
            }

            companyWarningUrl = "";
        });

    }


    function filtersActive() {
        return (
            (yearFilter && yearFilter.value !== 'all') ||
            (profileFilter && profileFilter.value !== 'all') ||
            (companyFilter && companyFilter.value !== 'all')
        );
    }



function updateProjectsCounter() {

    if (!projectsCounter) return;

    const totalProjects = projectCards.length;

    const visibleProjects =
        mapSelectionActive && currentProjectCard
            ? 1
            : (!filtersActive() && !showProjectCards)
                ? 0
                : Array.from(projectCards)
                    .filter(card =>
                        card.dataset.filterMatch === 'true'
                    ).length;

    projectsCounter.textContent =
        `${visibleProjects}/${totalProjects}`;
}



function updateProjectCardsVisibility() {

    /* =================================
       PROJECT SELECTED ON MAP
    ================================= */

    if (mapSelectionActive && currentProjectCard) {

        projectCards.forEach(card => {

            card.style.display =
                card === currentProjectCard ? '' : 'none';

        });

    } else {

        /* =================================
           NORMAL FILTER MODE
        ================================= */

        const hasActiveFilters = filtersActive();

        projectCards.forEach(card => {

            const filterMatch =
                card.dataset.filterMatch === 'true';

            if (hasActiveFilters) {

                card.style.display =
                    filterMatch ? '' : 'none';

            } else {

                card.style.display =
                    showProjectCards ? '' : 'none';

            }

        });

    }

    /* =================================
       GALLERY VISIBILITY
    ================================= */

    const hasVisibleProjects = Array.from(projectCards)
        .some(card => card.style.display !== 'none');

    if (gallerySection) {
        gallerySection.style.display =
            hasVisibleProjects ? '' : 'none';
    }

}



    function updateProjectCardsCheckboxState() {

        if (!showProjectCardsCheckbox) return;

        const hasActiveFilters = filtersActive();

        showProjectCardsCheckbox.indeterminate =
            mapSelectionActive || hasActiveFilters;

        showProjectCardsCheckbox.disabled =
            !mapSelectionActive && hasActiveFilters;

        // Keep map selection interactive, but match the grey filter-locked state.
        showProjectCardsCheckbox.style.accentColor =
            mapSelectionActive ? '#c9cdd1' : '';

        const checkboxLabel =
            showProjectCardsCheckbox.closest('label');

        if (checkboxLabel) {
            checkboxLabel.classList.toggle(
                'map-selection-lock',
                mapSelectionActive
            );
        }
    }



    function updateProjectCardsLabel() {

        if (!showProjectCardsLabel) return;

        const label =
            showProjectCardsLabel.closest('label');

        if (!label) return;

        showProjectCardsLabel.textContent =
            showProjectCards
                ? label.dataset.hide
                : label.dataset.show;
    }

/* ==============================
   MAP MODE — DISABLE FILTERS
============================== */

function setProjectFiltersDisabled(disabled) {

    [
        yearFilter,
        profileFilter,
        companyFilter,
    ].forEach(element => {

        if (element) {
            element.disabled = disabled;
        }

    });

    document.querySelectorAll('.combo-reset').forEach(button => {

        button.disabled = disabled;

    });

}



/* ==================================================
   PROJECT MAP — LEAFLET / OPENSTREETMAP
================================================== */

/* ---------- INITIALIZE MAP ---------- */

function createProjectMapPopup(project) {
    const categoryId = project.card.dataset.category;
    const category = categoryDictionary[categoryId];
    const categoryColor = category?.color || "#777777";

    const mainImage = project.card.querySelector(':scope > img');
    const imageSrc = mainImage?.getAttribute('src') || '';
    const imageAlt = mainImage?.getAttribute('alt') || project.name;

    const buttonLabels = {
        ru: "Открыть",
        en: "Open",
        et: "Ava"
    };

    const popup = document.createElement('div');
    popup.className = 'project-map-popup-card';
    popup.style.borderColor = categoryColor;

    if (imageSrc) {
        const image = document.createElement('img');
        image.className = 'project-map-popup-image';
        image.src = imageSrc;
        image.alt = imageAlt;
        popup.appendChild(image);
    }

    const title = document.createElement('div');
    title.className = 'project-map-popup-title';
    title.textContent = project.name;
    popup.appendChild(title);

    if (category) {
        const categoryLabel = document.createElement('div');
        categoryLabel.className = 'project-map-popup-category';
        categoryLabel.textContent = category.name;
        popup.appendChild(categoryLabel);
    }

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'cv-link project-map-popup-open';
    button.textContent = buttonLabels[lang] || buttonLabels.en;

    button.addEventListener('click', () => {
        selectProjectFromMap(project);
    });

    popup.appendChild(button);

    return popup;
}



function initializeProjectMap() {

    if (projectMap) return;

    const mapProjects = getMapProjects();

    projectMap = L.map(projectMapCanvas, {
        scrollWheelZoom: true,
        attributionControl: true,
        minZoom: 1,
        maxZoom: 18,
        maxBoundsViscosity: 1
    });

    projectMap.attributionControl.setPrefix(false);

    /* Map base layers */

    const baseLayers = {
        'OpenStreetMap': L.tileLayer(
            'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
            {
                maxZoom: 19,
                noWrap: true,
                attribution: '&copy; OpenStreetMap contributors'
            }
        ),

        'OpenTopoMap': L.tileLayer(
            'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
            {
                maxZoom: 17,
                subdomains: 'abc',
                attribution: '&copy; OpenTopoMap contributors'
            }
        ),

        'CyclOSM': L.tileLayer(
            'https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png',
            {
                maxZoom: 20,
                subdomains: 'abc',
                attribution: '&copy; CyclOSM contributors'
            }
        )
    };

    /* Default layer */

    baseLayers['OpenStreetMap'].addTo(projectMap);

    /* Layer selector — bottom left */

    L.control.layers(baseLayers, null, {
        position: 'bottomleft',
        collapsed: true
    }).addTo(projectMap);

    /* Default view — Estonia */

    projectMap.setView([58.5953, 25.0136], 7);

    const bounds = [];

    projectMapCluster = L.markerClusterGroup();

    projectMapUngroupedLayer = L.featureGroup();

    /* Project markers */

    mapProjects.forEach(project => {

        const categoryId = project.card.dataset.category;
        const category = categoryDictionary[categoryId];
        const markerColor = category?.color || "#777777";

        const marker = L.marker([
            project.lat,
            project.lng
        ], {
            icon: L.divIcon({
                className: 'project-map-marker',

                html: `
                    <div class="project-map-pin-3d">

                        <!-- Задняя поверхность -->
                        <svg class="pin-back"
                             width="32" height="44" viewBox="0 0 32 44"
                             xmlns="http://www.w3.org/2000/svg">

                            <path
                                d="
                                    M16 1
                                    C7.7 1 1 7.7 1 16
                                    C1 25 16 43 16 43
                                    C16 43 31 25 31 16
                                    C31 7.7 24.3 1 16 1Z

                                    M16 11
                                    A5 5 0 1 0 16 21
                                    A5 5 0 1 0 16 11Z
                                "
                                fill="${markerColor}"
                                fill-rule="evenodd"
                                stroke="#222"
                                stroke-width="1"
                            />
                        </svg>

                        <!-- Боковая поверхность 1 -->
                        <svg class="pin-side pin-side-1"
                             width="32" height="44" viewBox="0 0 32 44"
                             xmlns="http://www.w3.org/2000/svg">

                            <path
                                d="
                                    M16 1
                                    C7.7 1 1 7.7 1 16
                                    C1 25 16 43 16 43
                                    C16 43 31 25 31 16
                                    C31 7.7 24.3 1 16 1Z

                                    M16 11
                                    A5 5 0 1 0 16 21
                                    A5 5 0 1 0 16 11Z
                                "
                                fill="${markerColor}"
                                fill-rule="evenodd"
                            />
                        </svg>

                        <!-- Боковая поверхность 2 -->
                        <svg class="pin-side pin-side-2"
                             width="32" height="44" viewBox="0 0 32 44"
                             xmlns="http://www.w3.org/2000/svg">

                            <path
                                d="
                                    M16 1
                                    C7.7 1 1 7.7 1 16
                                    C1 25 16 43 16 43
                                    C16 43 31 25 31 16
                                    C31 7.7 24.3 1 16 1Z

                                    M16 11
                                    A5 5 0 1 0 16 21
                                    A5 5 0 1 0 16 11Z
                                "
                                fill="${markerColor}"
                                fill-rule="evenodd"
                            />
                        </svg>

                        <!-- Боковая поверхность 3 -->
                        <svg class="pin-side pin-side-3"
                             width="32" height="44" viewBox="0 0 32 44"
                             xmlns="http://www.w3.org/2000/svg">

                            <path
                                d="
                                    M16 1
                                    C7.7 1 1 7.7 1 16
                                    C1 25 16 43 16 43
                                    C16 43 31 25 31 16
                                    C31 7.7 24.3 1 16 1Z

                                    M16 11
                                    A5 5 0 1 0 16 21
                                    A5 5 0 1 0 16 11Z
                                "
                                fill="${markerColor}"
                                fill-rule="evenodd"
                            />
                        </svg>

                        <!-- Передняя поверхность -->
                        <svg class="pin-front"
                             width="32" height="44" viewBox="0 0 32 44"
                             xmlns="http://www.w3.org/2000/svg">

                            <defs>
                                <linearGradient
                                    id="pinGradient-${project.id}"
                                    x1="0%" y1="0%"
                                    x2="100%" y2="100%"
                                >
                                    <stop offset="0%"
                                          stop-color="#ffffff"
                                          stop-opacity="0.55"/>

                                    <stop offset="35%"
                                          stop-color="${markerColor}"/>

                                    <stop offset="100%"
                                          stop-color="#222222"
                                          stop-opacity="0.45"/>
                                </linearGradient>
                            </defs>

                            <path
                                d="
                                    M16 1
                                    C7.7 1 1 7.7 1 16
                                    C1 25 16 43 16 43
                                    C16 43 31 25 31 16
                                    C31 7.7 24.3 1 16 1Z

                                    M16 11
                                    A5 5 0 1 0 16 21
                                    A5 5 0 1 0 16 11Z
                                "
                                fill="url(#pinGradient-${project.id})"
                                fill-rule="evenodd"
                                stroke="#222"
                                stroke-width="1.5"
                            />

                            <!-- Блик, не заходящий в отверстие -->
                            <ellipse
                                cx="9" cy="8"
                                rx="2.5" ry="4"
                                fill="#fff"
                                opacity="0.35"
                            />

                        </svg>

                    </div>
                `,

                iconSize: [32, 44],
                iconAnchor: [16, 43],
                tooltipAnchor: [0, -40]
            })
        });

        // Tooltip — краткая подсказка при наведении
        marker.bindTooltip(
            category
                ? `${project.name} — ${category.name}`
                : project.name
        );

        // Popup — карточка проекта при щелчке
        marker.bindPopup(
            createProjectMapPopup(project),
            {
                maxWidth: 300,
                minWidth: 220,
                closeButton: true,
                autoPan: true
            }
        );

        // При щелчке закрываем Tooltip
        marker.on('click', () => {
            marker.closeTooltip();
        });

        projectMapCluster.addLayer(marker);

        projectMapMarkers.set(project.id, marker);

        bounds.push([
            project.lat,
            project.lng
        ]);

    });

    if (projectMapUngrouped) {
        projectMapUngroupedLayer.addTo(projectMap);
    } else {
        projectMapCluster.addTo(projectMap);
    }

    /* Limit map movement */

    if (bounds.length > 0) {

        projectMap.setMaxBounds(
            L.latLngBounds(bounds).pad(0.5)
        );

    }

    /* Store project bounds for fitting after modal is visible */

    if (bounds.length > 0) {
        projectMapBounds = L.latLngBounds(bounds);
    }

}




/* ---------- SELECT PROJECT ---------- */

async function selectProjectFromMap(project) {

    if (!project?.card) return;

    selectedMapProjectId = project.id;

    currentProjectCard = project.card;
    lastFocusedProject = project.card;

    mapSelectionActive = true;
    showingAll = false;

    projectCards.forEach(card => {

        card.classList.toggle(
            'project-active',
            card === currentProjectCard
        );

    });

    /* Close map, including fullscreen mode */

    await closeProjectMap();

    /* Update project display */

    updateProjectCardsVisibility();
    updateProjectCardsCheckboxState();
    updateProjectCardsLabel();

    filterGalleryImages();

    updateButtons();
    updateProjectsCounter();

    smoothScroll(gallerySection, SCROLL_TO_GALLERY);

}



/* ---------- OPEN MAP ---------- */

function openProjectMap() {

    if (!projectMapModal || !projectMapCanvas) return;

    projectMapModal.classList.add('open');

    updateProjectMapCountries();

    updateProjectMapCategories();


/* Create Show All and Fullscreen buttons — desktop only */

if (window.matchMedia('(min-width: 1025px)').matches) {

    const sidebar =
        document.getElementById('projectMapSidebar');


    /* Project Map — Ungroup objects checkbox */

    if (sidebar && !document.getElementById('projectMapUngroupCheckbox')) {

        const groupingLabels = {
            ru: 'Разгруппировать объекты',
            en: 'Ungroup objects',
            et: 'Grupeeringust loobumine'
        };

        const groupingLabel = document.createElement('label');
        groupingLabel.className = 'project-map-grouping-control';

        const groupingCheckbox = document.createElement('input');
        groupingCheckbox.type = 'checkbox';
        groupingCheckbox.id = 'projectMapUngroupCheckbox';
        groupingCheckbox.checked = projectMapUngrouped;

        const groupingText = document.createElement('span');
        groupingText.textContent =
            groupingLabels[lang] || groupingLabels.en;

        groupingLabel.appendChild(groupingCheckbox);
        groupingLabel.appendChild(groupingText);


        groupingCheckbox.addEventListener('change', () => {

            projectMapUngrouped = groupingCheckbox.checked;

            sessionStorage.setItem(
                projectMapGroupingStorageKey,
                String(projectMapUngrouped)
            );

            if (!projectMap) return;

            if (projectMapUngrouped) {

                projectMap.removeLayer(projectMapCluster);
                projectMapUngroupedLayer.addTo(projectMap);

            } else {

                projectMap.removeLayer(projectMapUngroupedLayer);
                projectMapCluster.addTo(projectMap);

            }

            applyProjectMapFilters();

        });


        sidebar.appendChild(groupingLabel);
    }


    if (sidebar && !projectMapShowAllBtn) {

        const buttonLabels = {
            ru: 'Показать все',
            en: 'Show all',
            et: 'Näita kõiki'
        };

        projectMapShowAllBtn =
            document.createElement('button');

        projectMapShowAllBtn.type = 'button';
        projectMapShowAllBtn.className = 'cv-link';
        projectMapShowAllBtn.textContent =
            buttonLabels[lang] || buttonLabels.en;

        projectMapShowAllBtn.addEventListener(
            'click',
            fitProjectMapToActiveProjects
        );

        sidebar.appendChild(projectMapShowAllBtn);
    }

    if (sidebar && !projectMapFullscreenBtn) {

        projectMapFullscreenBtn =
            document.createElement('button');

        projectMapFullscreenBtn.type = 'button';
        projectMapFullscreenBtn.className = 'cv-link';

        projectMapFullscreenBtn.addEventListener(
            'click',
            toggleProjectMapFullscreen
        );

        sidebar.appendChild(projectMapFullscreenBtn);

        updateProjectMapFullscreenButton();
    }
}


    if (typeof L === 'undefined') {
        console.error('Leaflet library is not loaded.');
        return;
    }

    initializeProjectMap();

    applyProjectMapFilters();

    startProjectMapPinRotation();

    /* Recalculate map size after modal becomes visible */

requestAnimationFrame(() => {

    if (projectMap) {

        projectMap.invalidateSize();

        if (projectMapBounds?.isValid()) {

            projectMap.fitBounds(projectMapBounds, {
                padding: [40, 40],
                maxZoom: 12
            });

        }

    }

});

function updateProjectMapFullscreenButton() {

    const labels = {
        ru: {
            enter: 'Полный экран',
            exit: 'Выйти из полного экрана'
        },
        en: {
            enter: 'Full screen',
            exit: 'Exit full screen'
        },
        et: {
            enter: 'Täisekraan',
            exit: 'Välju täisekraanilt'
        }
    };

    const lang = document.documentElement.lang
        .substring(0, 2)
        .toLowerCase();

    const currentLabels = labels[lang] || labels.en;

    if (!projectMapFullscreenBtn) return;

    projectMapFullscreenBtn.textContent =
        document.fullscreenElement === projectMapWindow
            ? currentLabels.exit
            : currentLabels.enter;
}

async function toggleProjectMapFullscreen() {

    if (!projectMapWindow) return;

    try {

        if (document.fullscreenElement === projectMapWindow) {

            await document.exitFullscreen();

        } else {

            savedMapView = projectMap
                ? {
                    center: projectMap.getCenter(),
                    zoom: projectMap.getZoom()
                }
                : null;

            await projectMapWindow.requestFullscreen();
        }

    } catch (error) {

        console.warn(
            'Project Map fullscreen failed:',
            error
        );

    }
}

/* ---------- FULLSCREEN CHANGE ---------- */

if (!projectMapFullscreenListenerAdded) {

    document.addEventListener('fullscreenchange', () => {

        const isFullscreen =
            document.fullscreenElement === projectMapWindow;

        const viewToRestore = savedMapView;

        updateProjectMapFullscreenButton();

        requestAnimationFrame(() => {

            if (!projectMap) return;

            projectMap.invalidateSize();

            if (viewToRestore) {
                projectMap.setView(
                    viewToRestore.center,
                    viewToRestore.zoom,
                    { animate: false }
                );
            }

        });

        if (!isFullscreen) {
            savedMapView = null;
        }

    });

    projectMapFullscreenListenerAdded = true;
}

}


/* ---------- CLOSE MAP ---------- */

async function closeProjectMap() {

    if (!projectMapModal) return;

    /* Stop 3D pin rotation */

    stopProjectMapPinRotation();

    /* Stop timeline animation */

    if (projectMapAnimationTimer !== null) {
        cancelAnimationFrame(projectMapAnimationTimer);
        projectMapAnimationTimer = null;
    }

    projectMapAnimationPlaying = false;

    projectTimelineMode = 'all';
    projectTimelineYear = projectTimelineMax;

    const timelineRange =
        projectMapTimelineSlider?.querySelector(
            '.project-map-year-range'
        );

    const timelineYearLabel =
        projectMapTimelineSlider?.querySelector(
            '.project-map-timeline-year'
        );

    if (timelineRange) {
        timelineRange.value = projectTimelineMax;
        timelineRange.step = '1';

        timelineRange.style.setProperty(
            '--timeline-progress',
            '100%'
        );
    }

    if (timelineYearLabel) {
        timelineYearLabel.textContent = projectTimelineMax;
    }

    updateProjectTimelineButtons();
    applyProjectMapFilters();
    updateProjectTimelineCounter();

    const animationButton =
        projectMapTimelineControls?.querySelector(
            '.project-map-animation-button'
        );

    if (animationButton) {
        animationButton.textContent =
            {
                ru: 'Анимация',
                en: 'Animation',
                et: 'Animatsioon'
            }[lang] || 'Animation';
    }

    if (document.fullscreenElement === projectMapWindow) {

        try {
            await document.exitFullscreen();
        } catch (error) {
            console.warn(
                'Project Map fullscreen exit failed:',
                error
            );
        }

    }

    projectMapModal.classList.remove('open');

}


/* ---------- MAP BUTTON EVENTS ---------- */

openProjectMapBtn?.addEventListener('click', openProjectMap);

closeProjectMapBtn?.addEventListener('click', closeProjectMap);

projectMapModal?.addEventListener('pointerdown', event => {

    if (event.target === projectMapModal) {
        closeProjectMap();
    }

});



document.addEventListener('keydown', event => {

    if (
        event.key !== 'Escape' ||
        !projectMapModal?.classList.contains('open')
    ) {
        return;
    }

    /* In fullscreen, let the browser exit fullscreen first */

    if (document.fullscreenElement === projectMapWindow) {
        return;
    }

    /* Close the modal only when not in fullscreen */

    closeProjectMap();

});


/* ---------- CLEAR SELECTED PROJECT ---------- */

function clearSelectedProject() {

    if (!currentProjectCard && !mapSelectionActive) return;

    /* Re-enable filters after map selection */
    if (mapSelectionActive) {
        setProjectFiltersDisabled(false);
    }

    currentProjectCard = null;
    lastFocusedProject = null;
    showingAll = false;

    mapSelectionActive = false;
    selectedMapProjectId = null;

    projectCards.forEach(card => {
        card.classList.remove('project-active');
    });

    /* Restore visibility according to current filters */
    filterProjects();
}


    /* ==============================
       Update All Buttons
    ============================== */
    function updateButtons() {

        const noActiveFiltersOrProject = !currentProjectCard && !filtersActive();

        showAllBtn.textContent = showingAll ? showFilteredText : showAllText;

        if (noActiveFiltersOrProject) {
            disableButton(showAllBtn);
        } else {
            enableButton(showAllBtn, () => {

                showingAll = !showingAll;

                if (showingAll) {
                    lastFocusedProject = currentProjectCard;
                    currentProjectCard = null;
                    projectCards.forEach(c => c.classList.remove('project-active'));
                } else {
                    currentProjectCard = lastFocusedProject;
                    projectCards.forEach(c => c.classList.remove('project-active'));

                    if (currentProjectCard)
                        currentProjectCard.classList.add('project-active');
                }

                filterGalleryImages();
                updateButtons();
            });
        }

        if (currentProjectCard) {
            enableButton(backToProjectBtn, () => smoothScroll(currentProjectCard, SCROLL_TO_PROJECT));
        } else {
            disableButton(backToProjectBtn);
        }


        /* Selected project reset button */

        if (currentProjectCard || mapSelectionActive) {
            enableButton(resetSelectedProjectBtn, clearSelectedProject);
        } else {
            disableButton(resetSelectedProjectBtn);
        }

        /* ==============================
           Company Website / Information
        ============================== */

        if (companyFilter && companySiteBtn) {

            const selectedOption =
                companyFilter.options[companyFilter.selectedIndex];

            const website =
                selectedOption?.dataset.site || "";

            const information =
                selectedOption?.dataset.info || "";

            const dropdown =
                companySiteBtn.closest('.company-dropdown');


            /* закрываем меню */

            if (dropdown) {
                dropdown.classList.remove('open');
            }


            /* НЕТ ССЫЛОК */

            if (!website && !information) {

                disableButton(companySiteBtn);

                companyWebsiteLink.style.display = 'none';
                companyInfoLink.style.display = 'none';
                companyMenu.style.display = 'none';

            }


            /* ДВЕ ССЫЛКИ */

        else if (website && information) {

            enableButton(companySiteBtn);

            companyWebsiteLink.href = website;
            companyWebsiteLink.style.display = '';

            companyInfoLink.href = information;
            companyInfoLink.style.display = '';

            companyMenu.style.display = '';

            companySiteBtn.onclick = (e) => {

                e.stopPropagation();

                dropdown.classList.toggle('open');

            };

            companyWebsiteLink.onclick = (e) => {

                if (hasCompanyWarning()) {

                    e.preventDefault();
                    e.stopPropagation();

                    showCompanyWarning(website);

                }

            };

        }


            /* ОДНА ССЫЛКА */

            else {

                const url = website || information;

                companyWebsiteLink.style.display = 'none';
                companyInfoLink.style.display = 'none';
                companyMenu.style.display = 'none';

                enableButton(
                    companySiteBtn,
                    () => {

                        if (hasCompanyWarning()) {
                            showCompanyWarning(url);
                        } else {
                            window.open(url, '_blank');
                        }

                    }
                );
            }
        }

        if (profileFilter && profileSiteBtn) {

            const selectedOption = profileFilter.options[profileFilter.selectedIndex];
            const url = selectedOption?.dataset.site || "";

            if (url) {
                enableButton(profileSiteBtn, () => window.open(url, '_blank'));
            } else {
                disableButton(profileSiteBtn);
            }
        }

        if (currentProjectCard) {
            updateVideoButton(currentProjectCard.dataset.project);
            updateGoogleMapButton(currentProjectCard);
            updateHistoryButton(currentProjectCard.dataset.project);
            updateSitePhotosButton(currentProjectCard);
        } else {
            disableButton(videoBtn);
            disableButton(googleMapBtn);
            disableButton(historyBtn);
            disableButton(sitePhotosBtn);
        }
    }

    function updateHistoryButton(projectCode) {

        if (!historyBtn || !projectCode || !projectHistory[projectCode]) {
            disableButton(historyBtn);
            return;
        }

        enableButton(historyBtn, () => window.open(projectHistory[projectCode], '_blank'));
        }

    function updateVideoButton(projectCode) {

        if (!videoBtn || !projectCode) {
            disableButton(videoBtn);
            return;
        }

        const videos = projectVideo[projectCode];

        videoMenu.innerHTML = "";

        /* no videos */

        if (!videos || videos === 0 || videos.length === 0) {

            disableButton(videoBtn);

            return;
        }

        enableButton(videoBtn);

        /* build dropdown */

        videos.forEach(video => {

        const link = document.createElement('button');

        link.type = "button";

        link.className = "video-menu-item";

        link.textContent = video.title;

link.onclick = () => {
    window.openVideoModal(video.url);
};

videoMenu.appendChild(link);

        });

        /* open / close dropdown */

        videoBtn.onclick = (e) => {

            e.stopPropagation();

            const dropdown =
                videoBtn.closest('.video-dropdown');

            dropdown.classList.toggle('open');

        };

    }

    function updateGoogleMapButton(card) {

        if (!googleMapBtn) return;

        const lat = card?.dataset.lat;
        const lng = card?.dataset.lng;

        if (lat && lng && lat !== "0" && lng !== "0") {

            enableButton(googleMapBtn, () => {

                const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&zoom=17`;
                window.open(url, '_blank');

            });

    
        } else {
            disableButton(googleMapBtn);
        }
    }


    /* ==============================
       SITE PHOTOS
    ============================== */

    function updateSitePhotosButton(card) {

        if (!sitePhotosBtn) return;

        const url = card?.dataset.sitePhotos;

        if (url) {

            enableButton(sitePhotosBtn, () => {
                window.open(url, '_blank');
            });

        } else {

            disableButton(sitePhotosBtn);

        }
    }


    /* ==============================
       Gallery Filter
    ============================== */
    function filterGalleryImages() {

        galleryImages.forEach(img => {

            const projectFolder =
                img.getAttribute('href').split('/')[0];

            /* Находим карточку, которой принадлежит фото */

            const card =
                Array.from(projectCards).find(card => {

                    /* Обычный случай:
                       папка = data-project */

                    if (card.dataset.project === projectFolder) {
                        return true;
                    }

                    /* Особый случай:
                       папка фото определяется по первой фотографии карточки */

                    const cardImg =
                        card.querySelector(':scope > img');

                    if (!cardImg) return false;

                    const cardFolder =
                        cardImg.getAttribute('src').split('/')[0];

                    return cardFolder === projectFolder;

                });


            /* Если карточка не найдена —
               фотографию не показываем */

            if (!card) {

                img.style.display = 'none';

                return;

            }


            /* ==================================================
               SHOW ALL
            ================================================== */

            if (showingAll) {

                img.style.display = '';

                return;

            }


            /* ==================================================
               АКТИВИРОВАН КОНКРЕТНЫЙ ПРОЕКТ
            ================================================== */

            if (currentProjectCard) {

                img.style.display =
                    card === currentProjectCard
                        ? ''
                        : 'none';

                return;

            }


            /* ==================================================
               РАБОТАЕТ ФИЛЬТР ПРОЕКТОВ
            ================================================== */

            img.style.display =
                card.dataset.filterMatch === 'true'
                    ? ''
                    : 'none';

        });

    }

    /* ==============================
       Project Click
    ============================== */
    projectCards.forEach(card => {

        const img = card.querySelector('img');

        if (!img) return;

        if (projectHistory[img.getAttribute('src').split('/')[0]])
            card.classList.add('has-history');

        card.addEventListener('click', () => {

            projectCards.forEach(c =>
                c.classList.remove('project-active')
            );

            card.classList.add('project-active');

            currentProjectCard = card;
            lastFocusedProject = card;
            showingAll = false;

            filterGalleryImages();
            updateButtons();

            smoothScroll(gallerySection, SCROLL_TO_GALLERY);
        });
    });

    /* ==============================
       Project Filters
    ============================== */
    function filterProjects() {

        /* Exit map selection mode */

        if (mapSelectionActive) {
            mapSelectionActive = false;
            selectedMapProjectId = null;
        }

        const selectedYear = yearFilter?.value || 'all';
        const selectedProfile = profileFilter?.value || 'all';
        const selectedCompany = companyFilter?.value || 'all';

        const hasActiveFilters =
            selectedYear !== 'all' ||
            selectedProfile !== 'all' ||
            selectedCompany !== 'all';

        // Preserve the checkbox setting while filters temporarily control visibility.
        if (!filtersWereActive && hasActiveFilters) {
            showProjectCardsBeforeFilter = showProjectCards;
        }

        // When the last filter is cleared, restore the previous checkbox setting.
        if (filtersWereActive && !hasActiveFilters) {
            showProjectCards = showProjectCardsBeforeFilter;

            if (showProjectCardsCheckbox) {
                showProjectCardsCheckbox.checked = showProjectCardsBeforeFilter;
            }
        }

        filtersWereActive = hasActiveFilters;

        currentProjectCard = null;
        showingAll = false;

        projectCards.forEach(project => {

            const years =
                project.dataset.years
                    .split(',')
                    .map(y => y.trim());

            const companyId =
                project.dataset.companyId;

            const yearMatch =
                selectedYear === 'all' ||
                years.includes(selectedYear);

            const prof1 = project.dataset.prof_1;
            const prof2 = project.dataset.prof_2;
            const prof3 = project.dataset.prof_3;

            const profileMatch =
                selectedProfile === 'all' ||
                selectedProfile === prof1 ||
                selectedProfile === prof2 ||
                selectedProfile === prof3;

            const companyMatch =
                selectedCompany === 'all' ||
                companyId === selectedCompany;

            const filterMatch =
                yearMatch &&
                companyMatch &&
                profileMatch;

            project.dataset.filterMatch =
                filterMatch ? 'true' : 'false';

            project.classList.remove('project-active');
        });

    updateProjectCardsVisibility();
    updateProjectCardsCheckboxState();
    filterGalleryImages();
    updateButtons();
    updateProjectsCounter();
    updateProjectCardsLabel();
    }

    yearFilter?.addEventListener('change', () => {
        filterProjects();
        syncFilterWidths();
    });

    profileFilter?.addEventListener('change', filterProjects);
    companyFilter?.addEventListener('change', filterProjects);

    showProjectCardsCheckbox?.addEventListener('change', () => {

        /* Exit map selection mode */

        if (mapSelectionActive) {

            mapSelectionActive = false;
            selectedMapProjectId = null;
            currentProjectCard = null;

            projectCards.forEach(card => {
                card.classList.remove('project-active');
            });

            setProjectFiltersDisabled(false);
        }

        /* Update checkbox state */

        showProjectCardsCheckbox.indeterminate = false;

        showProjectCards =
            showProjectCardsCheckbox.checked;

        /* Update project display */

        updateProjectCardsVisibility();
        updateProjectCardsCheckboxState();
        updateProjectCardsLabel();

        filterGalleryImages();

        updateButtons();
        updateProjectsCounter();

    });

    /* ==============================
       Smooth Scroll
    ============================== */
    function smoothScroll(target, duration = 800) {

        if (!target) return;

        const start = window.scrollY || window.pageYOffset;
        const end = target.getBoundingClientRect().top + start - 20;
        const distance = end - start;

        let startTime = null;

        function animation(currentTime) {

            if (!startTime)
                startTime = currentTime;

            const timeElapsed = currentTime - startTime;

            const progress =
                Math.min(timeElapsed / duration, 1);

            const ease =
                0.5 * (1 - Math.cos(Math.PI * progress));

            window.scrollTo(
                0,
                start + distance * ease
            );

            if (timeElapsed < duration)
                requestAnimationFrame(animation);
        }

        requestAnimationFrame(animation);
    }

    /* ==============================
       Sync Filter Widths
    ============================== */
    function syncFilterWidths() {

        if (!yearCombo || !companyCombo) return;

        yearCombo.style.width =
            window.innerWidth <= 768
                ? "100%"
                : companyCombo.offsetWidth + "px";
    }

    window.addEventListener('load', syncFilterWidths);
    window.addEventListener('resize', syncFilterWidths);

    /* ==============================
       Combo Reset Buttons
    ============================== */
    document.querySelectorAll('.combo-reset').forEach(btn => {

        const targetId = btn.dataset.target;
        const select = document.getElementById(targetId);

        if (!select) return;

        btn.addEventListener('click', () => {

            select.value = 'all';

            filterProjects();
        });
    });

    document.addEventListener('click', (e) => {

        const videoDropdown =
            document.querySelector('.video-dropdown');

        const companyDropdown =
            document.querySelector('.company-dropdown');


        if (videoDropdown &&
            !videoDropdown.contains(e.target)) {

            videoDropdown.classList.remove('open');

        }


        if (companyDropdown &&
            !companyDropdown.contains(e.target)) {

            companyDropdown.classList.remove('open');

        }

    });

    /* ==============================
       Initial Setup
    ============================== */
    filterProjects();
    filterGalleryImages();
    updateButtons();
    syncFilterWidths();
    updateProjectsCounter(); /* NEW */

});





