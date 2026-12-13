document.addEventListener("DOMContentLoaded", () => {

    const allGalleryLinks =
        Array.from(document.querySelectorAll("#gallery .gallery a"));

    const lispGalleryContainers =
        Array.from(document.querySelectorAll("#lisp-demo .lisp-gallery"));

    let galleryLinks = [];
    let currentIndex = 0;


    /* ============================================================
       ФОРМИРУЕМ АКТУАЛЬНЫЙ СПИСОК ФОТОГРАФИЙ
    ============================================================ */

    function updateGalleryLinks() {

        galleryLinks = allGalleryLinks.filter(link => {

            const img = link.querySelector("img");

            if (!img) return false;

            return link.style.display !== "none";

        });

    }


    /* ============================================================
       ОТКРЫТИЕ ГАЛЕРЕЙ LISP DEMO
    ============================================================ */

    lispGalleryContainers.forEach(container => {

        const links = Array.from(
    container.querySelectorAll("a[data-viewer-image][href]")
);

        if (!links.length) return;

        // Первая ссылка — видимая точка входа в галерею.
        // Остальные ссылки содержат фотографии и не отображаются на странице.
        const triggerLink = links[0];

        links.slice(1).forEach(link => {
            link.hidden = true;
        });

        triggerLink.addEventListener("click", e => {

            e.preventDefault();

            // Все ссылки блока входят в одну галерею,
            // даже если у дополнительных ссылок нет элементов <img>.
            galleryLinks = links;
            currentIndex = 0;

            const old = document.querySelector(".lightbox-overlay");
            if (old) old.remove();

            openLightbox(galleryLinks[currentIndex].href);

        });

    });


    /* ============================================================
       СОВМЕСТИМОСТЬ СО СТАРОЙ ОДИНОЧНОЙ ССЫЛКОЙ LISP DEMO
    ============================================================ */

    document.querySelectorAll("#lisp-demo [data-viewer-image]").forEach(link => {

        // Ссылки внутри .lisp-gallery обрабатываются общим механизмом выше.
        if (link.closest(".lisp-gallery")) return;

        link.addEventListener("click", e => {

            e.preventDefault();

            galleryLinks = [link];
            currentIndex = 0;

            const old = document.querySelector(".lightbox-overlay");
            if (old) old.remove();

            openLightbox(link.href);

        });

    });



    /* ============================================================
       TESTING — DESCRIPTION И GALLERY
    ============================================================ */

    // Открытие PDF с описанием испытаний.
    document.querySelectorAll(
        '#testing .testing-description-btn[data-testing-description="lakhta-ft01"]'
    ).forEach(button => {

        button.addEventListener("click", () => {

            window.open(
                "Testing/Lakhta_FT01/Lakhta_FT01_RUS.pdf",
                "_blank",
                "noopener"
            );

        });

    });


    // Открытие галереи фотографий Lakhta FT01.
    document.querySelectorAll(
        '#testing .testing-gallery-btn[data-testing-gallery="lakhta-ft01"]'
    ).forEach(button => {

        button.addEventListener("click", () => {

            galleryLinks = [
                { href: "Testing/Lakhta_FT01/Lakhta_FT01_001.webp" },
                { href: "Testing/Lakhta_FT01/Lakhta_FT01_002.webp" },
                { href: "Testing/Lakhta_FT01/Lakhta_FT01_003.webp" },
                { href: "Testing/Lakhta_FT01/Lakhta_FT01_004.webp" }
            ];

            currentIndex = 0;

            const old = document.querySelector(".lightbox-overlay");
            if (old) old.remove();

            openLightbox(galleryLinks[currentIndex].href);

        });

    });




    /* ============================================================
       ОТКРЫТИЕ ФОТО
    ============================================================ */

    allGalleryLinks.forEach(link => {

        link.addEventListener("click", e => {

            e.preventDefault();

            updateGalleryLinks();

            currentIndex = galleryLinks.indexOf(link);

            if (currentIndex === -1) return;

            const old =
                document.querySelector(".lightbox-overlay");

            if (old) old.remove();

            openLightbox(link.href);

        });

    });


    /* ============================================================
       LIGHTBOX
    ============================================================ */

    function openLightbox(src) {

        const overlay =
            document.createElement("div");

        // Атрибут hidden должен работать независимо от внешних CSS-правил.
        if (!document.getElementById("lightbox-nav-hidden-style")) {
            const style = document.createElement("style");
            style.id = "lightbox-nav-hidden-style";
            style.textContent = `
                .lightbox-prev[hidden],
                .lightbox-next[hidden] { display: none !important; }

                /* Solid triangle arrows, matching the certificate viewer. */
                .lightbox-prev::before,
                .lightbox-next::before {
                    content: "";
                    display: block;
                    width: 12px;
                    height: 16px;
                    flex: 0 0 auto;
                    background: currentColor;
                }
                .lightbox-prev::before {
                    clip-path: polygon(0 50%, 100% 0, 100% 100%);
                }
                .lightbox-next::before {
                    clip-path: polygon(0 0, 100% 50%, 0 100%);
                }

                @media (min-width: 601px) {
                    .lightbox-img {
                        max-width: calc(100vw - 120px) !important;
                        max-height: calc(100vh - 160px) !important;
                        object-fit: contain;
                    }
                    .lightbox-counter {
                        bottom: 54px !important;
                        font-size: 14px !important;
                        padding: 5px 11px !important;
                    }
                    .lightbox-dots { bottom: 10px !important; gap: 6px !important; }
                    .lightbox-counter { font-size: 12px !important; padding: 3px 7px !important; bottom: 30px !important; }
                    .lightbox-dots button { width: 8px !important; height: 8px !important; min-width: 8px !important; }
                }
            `;
            document.head.appendChild(style);
        }

        overlay.className =
            "lightbox-overlay";


        const img =
            document.createElement("img");

        img.className =
            "lightbox-img";

        img.src = src;
        // Плавное растворение между фотографиями.
        img.style.transition = "opacity 2700ms ease-in-out";
        img.style.opacity = "1";

        // Масштабирование фотографии кнопками + / − в левом верхнем углу.
        let imageZoom = 1;
        const MIN_ZOOM = 1;
        const MAX_ZOOM = 4;
        const ZOOM_STEP = 0.25;

        const zoomControls = document.createElement("div");
        zoomControls.className = "lightbox-zoom-controls";
        Object.assign(zoomControls.style, {
            position: "absolute",
            top: "18px",
            left: "18px",
            zIndex: "10002",
            display: "flex",
            gap: "8px"
        });

        function makeZoomButton(label, ariaLabel) {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = label;
            button.setAttribute("aria-label", ariaLabel);
            Object.assign(button.style, {
                width: "42px",
                height: "42px",
                padding: "0",
                border: "1px solid #fff",
                borderRadius: "50%",
                background: "transparent",
                color: "#fff",
                font: "28px/1 Arial, sans-serif",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxSizing: "border-box",
                transition: "background-color 0.15s ease, color 0.15s ease"
            });
            const activate = () => {
                button.style.backgroundColor = "#fff";
                button.style.color = "#000";
            };
            const reset = () => {
                button.style.backgroundColor = "transparent";
                button.style.color = "#fff";
            };
            button.addEventListener("mouseenter", activate);
            button.addEventListener("mousedown", activate);
            button.addEventListener("mouseup", reset);
            button.addEventListener("mouseleave", reset);
            button.addEventListener("focus", activate);
            button.addEventListener("blur", reset);
            return button;
        }

        const zoomInBtn = makeZoomButton("+", "Zoom in");
        const zoomOutBtn = makeZoomButton("−", "Zoom out");

        // Панорамирование увеличенного изображения мышью и пальцем.
        // Координаты хранятся в экранных пикселях, поэтому перемещение
        // остаётся предсказуемым при любом масштабе.
        let panX = 0;
        let panY = 0;
        let dragPointerId = null;
        let dragStartX = 0;
        let dragStartY = 0;
        let dragOriginX = 0;
        let dragOriginY = 0;
        const activePointers = new Map();
        let pinchStartDistance = 0;
        let pinchStartZoom = 1;

        function clampPan() {
            const maxX = Math.max(0, (img.offsetWidth * imageZoom - overlay.clientWidth) / 2);
            const maxY = Math.max(0, (img.offsetHeight * imageZoom - overlay.clientHeight) / 2);
            panX = Math.max(-maxX, Math.min(maxX, panX));
            panY = Math.max(-maxY, Math.min(maxY, panY));
        }

        function applyZoom() {
            imageZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, imageZoom));
            if (imageZoom <= MIN_ZOOM) {
                imageZoom = MIN_ZOOM;
                panX = 0;
                panY = 0;
            }
            clampPan();
            img.style.transform = `translate(${panX}px, ${panY}px) scale(${imageZoom})`;
            img.style.transformOrigin = "center center";
            img.style.cursor = imageZoom > 1 ? (dragPointerId === null ? "grab" : "grabbing") : "default";
            zoomInBtn.disabled = imageZoom >= MAX_ZOOM;
            zoomOutBtn.disabled = imageZoom <= MIN_ZOOM;
            zoomInBtn.style.opacity = zoomInBtn.disabled ? "0.45" : "1";
            zoomOutBtn.style.opacity = zoomOutBtn.disabled ? "0.45" : "1";
        }

        function pointerDistance(a, b) {
            return Math.hypot(a.x - b.x, a.y - b.y);
        }

        img.addEventListener("dragstart", event => event.preventDefault());
        img.addEventListener("pointerdown", event => {
            if (event.pointerType === "mouse" && event.button !== 0) return;
            event.preventDefault();
            activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
            img.setPointerCapture(event.pointerId);

            if (activePointers.size === 2) {
                const points = [...activePointers.values()];
                pinchStartDistance = pointerDistance(points[0], points[1]);
                pinchStartZoom = imageZoom;
                dragPointerId = null;
            } else if (activePointers.size === 1 && imageZoom > 1) {
                dragPointerId = event.pointerId;
                dragStartX = event.clientX;
                dragStartY = event.clientY;
                dragOriginX = panX;
                dragOriginY = panY;
                applyZoom();
            }
        });

        img.addEventListener("pointermove", event => {
            if (!activePointers.has(event.pointerId)) return;
            activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

            if (activePointers.size >= 2) {
                const points = [...activePointers.values()];
                const distance = pointerDistance(points[0], points[1]);
                if (pinchStartDistance > 0) {
                    imageZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM,
                        pinchStartZoom * distance / pinchStartDistance));
                    applyZoom();
                }
            } else if (event.pointerId === dragPointerId && imageZoom > 1) {
                panX = dragOriginX + event.clientX - dragStartX;
                panY = dragOriginY + event.clientY - dragStartY;
                applyZoom();
            }
        });

        function finishPointer(event) {
            activePointers.delete(event.pointerId);
            if (event.pointerId === dragPointerId) dragPointerId = null;
            if (activePointers.size < 2) pinchStartDistance = 0;
            applyZoom();
        }
        img.addEventListener("pointerup", finishPointer);
        img.addEventListener("pointercancel", finishPointer);
        img.addEventListener("lostpointercapture", finishPointer);

        // Колесо мыши также управляет масштабом, когда курсор над фото.
        img.addEventListener("wheel", event => {
            event.preventDefault();
            const direction = event.deltaY < 0 ? 1 : -1;
            imageZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM,
                +(imageZoom + direction * ZOOM_STEP).toFixed(2)));
            applyZoom();
        }, { passive: false });

        window.addEventListener("resize", applyZoom);

        zoomInBtn.addEventListener("click", () => {
            imageZoom = Math.min(MAX_ZOOM, +(imageZoom + ZOOM_STEP).toFixed(2));
            applyZoom();
        });
        zoomOutBtn.addEventListener("click", () => {
            imageZoom = Math.max(MIN_ZOOM, +(imageZoom - ZOOM_STEP).toFixed(2));
            applyZoom();
        });
        zoomControls.append(zoomInBtn, zoomOutBtn);
        applyZoom();

        let slideshowTimer = null;
        let slideshowRunning = false;


        const closeBtn =
            document.createElement("button");

        closeBtn.className =
            "lightbox-close";

        closeBtn.type = "button";
        closeBtn.setAttribute("aria-label", "Close image viewer");
        closeBtn.textContent = "×";

        // Круглая кнопка закрытия: белый крест и белый контур.
        // При наведении/нажатии круг становится белым, крест — чёрным.
        Object.assign(closeBtn.style, {
            position: "absolute",
            top: "18px",
            right: "18px",
            zIndex: "10001",
            width: "42px",
            height: "42px",
            padding: "0",
            border: "1px solid #fff",
            borderRadius: "50%",
            background: "transparent",
            color: "#fff",
            font: "32px/38px Arial, sans-serif",
            textAlign: "center",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxSizing: "border-box",
            transition: "background-color 0.15s ease, color 0.15s ease"
        });

        const activateCloseButton = () => {
            closeBtn.style.backgroundColor = "#fff";
            closeBtn.style.color = "#000";
        };

        const resetCloseButton = () => {
            closeBtn.style.backgroundColor = "transparent";
            closeBtn.style.color = "#fff";
        };

        closeBtn.addEventListener("mouseenter", activateCloseButton);
        closeBtn.addEventListener("mousedown", activateCloseButton);
        closeBtn.addEventListener("mouseup", activateCloseButton);
        closeBtn.addEventListener("mouseleave", resetCloseButton);
        closeBtn.addEventListener("focus", activateCloseButton);
        closeBtn.addEventListener("blur", resetCloseButton);

        // Кнопка слайд-шоу находится по центру той же верхней строки,
        // что и крестик закрытия.
        const slideshowBtn = document.createElement("button");
        slideshowBtn.className = "lightbox-slideshow";
        slideshowBtn.type = "button";
        slideshowBtn.setAttribute("aria-label", "Start slideshow");
        slideshowBtn.textContent = "▶";
        Object.assign(slideshowBtn.style, {
            position: "absolute",
            top: "18px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: "10001",
            width: "42px",
            height: "42px",
            padding: "0 0 0 2px",
            border: "1px solid #fff",
            borderRadius: "50%",
            background: "transparent",
            color: "#fff",
            font: "17px/1 Arial, sans-serif",
            textAlign: "center",
            cursor: "pointer",
            display: galleryLinks.length > 1 ? "flex" : "none",
            alignItems: "center",
            justifyContent: "center",
            boxSizing: "border-box",
            transition: "background-color 0.15s ease, color 0.15s ease"
        });

        const activateSlideshowButton = () => {
            slideshowBtn.style.backgroundColor = "#fff";
            slideshowBtn.style.color = "#000";
        };
        const resetSlideshowButton = () => {
            slideshowBtn.style.backgroundColor = "transparent";
            slideshowBtn.style.color = "#fff";
        };
        slideshowBtn.addEventListener("mouseenter", activateSlideshowButton);
        slideshowBtn.addEventListener("mousedown", activateSlideshowButton);
        slideshowBtn.addEventListener("mouseup", resetSlideshowButton);
        slideshowBtn.addEventListener("mouseleave", resetSlideshowButton);
        slideshowBtn.addEventListener("focus", activateSlideshowButton);
        slideshowBtn.addEventListener("blur", resetSlideshowButton);

        const prev =
            document.createElement("button");

        prev.className =
            "lightbox-prev";

        prev.textContent = "";
        prev.type = "button";
        prev.setAttribute("aria-label", "Previous photo");
        prev.hidden = true;

        const next =
            document.createElement("button");

        next.className = "lightbox-next";
        next.textContent = "";
        next.type = "button";
        next.setAttribute("aria-label", "Next photo");
        next.hidden = true;

        // Стрелки оформлены в той же логике, что и крестик:
        // белый символ в круге с белой обводкой; при наведении
        // круг становится белым, а символ — чёрным.
        const styleArrowButton = (button, side) => {
            Object.assign(button.style, {
                position: "absolute",
                top: "50%",
                [side]: "18px",
                transform: "translateY(-50%)",
                zIndex: "10001",
                width: "42px",
                height: "42px",
                padding: "0",
                border: "1px solid #fff",
                borderRadius: "50%",
                background: "transparent",
                color: "#fff",
                font: "32px/38px Arial, sans-serif",
                textAlign: "center",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxSizing: "border-box",
                transition: "background-color 0.15s ease, color 0.15s ease"
            });

            const activate = () => {
                button.style.backgroundColor = "#fff";
                button.style.color = "#000";
            };

            const reset = () => {
                button.style.backgroundColor = "transparent";
                button.style.color = "#fff";
            };

            button.addEventListener("mouseenter", activate);
            button.addEventListener("mousedown", activate);
            button.addEventListener("mouseup", activate);
            button.addEventListener("mouseleave", reset);
            button.addEventListener("focus", activate);
            button.addEventListener("blur", reset);
        };

        styleArrowButton(prev, "left");
        styleArrowButton(next, "right");


        // Стрелки показываем только тогда, когда есть что перелистывать.
        // galleryLinks содержит актуальный список видимых изображений.
        prev.hidden = galleryLinks.length < 2;
        next.hidden = galleryLinks.length < 2;

        const dots = document.createElement("div");
        dots.className = "lightbox-dots";
        Object.assign(dots.style, {
            position: "absolute",
            left: "50%",
            bottom: "22px",
            transform: "translateX(-50%)",
            display: galleryLinks.length > 1 ? "flex" : "none",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            zIndex: "10001",
            position: "absolute"
        });

        const activeDotPill = document.createElement("span");
        activeDotPill.setAttribute("aria-hidden", "true");
        Object.assign(activeDotPill.style, {
            position: "absolute", left: "0", top: "0",
            width: window.innerWidth <= 600 ? "18px" : "22px",
            height: window.innerWidth <= 600 ? "10px" : "14px", borderRadius: "999px",
            background: "#fff", pointerEvents: "none",
            willChange: "transform, width",
            zIndex: "1"
        });

        // Индикатор текущей фотографии в формате 1 / N.
        const counter = document.createElement("div");
        counter.className = "lightbox-counter";
        counter.setAttribute("aria-live", "polite");
        counter.textContent = `${currentIndex + 1} / ${galleryLinks.length}`;
        Object.assign(counter.style, {
            position: "absolute",
            left: "50%",
            bottom: "44px",
            transform: "translateX(-50%)",
            padding: "3px 9px",
            borderRadius: "14px",
            background: "rgba(25,25,25,0.78)",
            color: "#fff",
            font: "12px/1.2 Arial, Helvetica, sans-serif",
            whiteSpace: "nowrap",
            zIndex: "10001",
            display: galleryLinks.length > 1 ? "block" : "none"
        });

        function changeImage(newSrc, useFade = true) {
            if (img.src === new URL(newSrc, document.baseURI).href) return;

            // Ручное перелистывание стрелками/клавиатурой/точками — мгновенно,
            // без эффекта затемнения. Плавное растворение остаётся для слайд-шоу.
            imageZoom = 1;
            panX = 0;
            panY = 0;
            activePointers.clear();
            dragPointerId = null;
            applyZoom();

            if (!useFade) {
                img.style.transition = "none";
                img.style.opacity = "1";
                img.src = newSrc;
                return;
            }
            img.style.transition = "opacity 2700ms ease-in-out";

            const preload = new Image();

            preload.onload = () => {
                // Плавно гасим старую фотографию
                img.style.opacity = "0";

                window.setTimeout(() => {
                    // Меняем фотографию после угасания
                    img.src = newSrc;

                    // Фиксируем прозрачное состояние
                    img.style.opacity = "0";
                    void img.offsetWidth;

                    // Плавно проявляем новую фотографию
                    requestAnimationFrame(() => {
                        img.style.opacity = "1";
                    });
                }, 2700);
            };

            preload.onerror = () => {
                img.src = newSrc;
                img.style.opacity = "1";
            };

            preload.src = newSrc;
        }

        const dotButtons = galleryLinks.map((galleryLink, index) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.setAttribute("aria-label", `Show photo ${index + 1}`);
            dot.setAttribute("aria-current", index === currentIndex ? "true" : "false");
            Object.assign(dot.style, {
                width: window.innerWidth <= 600 ? "8px" : "12px",
                height: window.innerWidth <= 600 ? "8px" : "12px",
                minWidth: window.innerWidth <= 600 ? "8px" : "12px",
                padding: "0",
                border: "1px solid rgba(255,255,255,0.75)",
                borderRadius: "50%",
                background: "transparent",
                opacity: index === currentIndex ? "1" : "0.75",
                cursor: "pointer",
                boxSizing: "border-box",
                position: "relative",
                zIndex: "2"
            });
            dot.addEventListener("click", () => {
                const previousIndex = currentIndex;
                currentIndex = index;
                changeImage(galleryLinks[currentIndex].href, false);
                updateDots(previousIndex);
                updateCounter();
            });
            dots.appendChild(dot);
            return dot;
        });

        dots.prepend(activeDotPill);

        let activeDotPillAnimation = null;

        function getActivePillX(dot) {
            return dot.offsetLeft + (dot.offsetWidth - activeDotPill.offsetWidth) / 2;
        }

        // Двухфазное перемещение активного овала:
        // сначала одна граница растягивает его к новой точке,
        // затем вторая граница догоняет и возвращает исходную ширину.
        function animateActiveDotPill(previousIndex, nextIndex) {
            const activeDot = dotButtons[nextIndex];
            if (!activeDot) return;

            const baseWidth = window.innerWidth <= 600 ? 18 : 22;
            const dotsRect = dots.getBoundingClientRect();
            const pillRect = activeDotPill.getBoundingClientRect();
            const fromX = pillRect.left - dotsRect.left;
            const fromWidth = pillRect.width || baseWidth;
            const targetX = getActivePillX(activeDot);

            if (activeDotPillAnimation) {
                activeDotPillAnimation.cancel();
                activeDotPillAnimation = null;
            }

            const finish = {
                transform: `translateX(${targetX}px)`,
                width: `${baseWidth}px`
            };

            if (previousIndex === nextIndex ||
                !Number.isFinite(fromX) ||
                Math.abs(targetX - fromX) < 0.5) {
                activeDotPill.style.transform = finish.transform;
                activeDotPill.style.width = finish.width;
                return;
            }

            const movingRight = targetX > fromX;
            const stretchedWidth = movingRight
                ? targetX + baseWidth - fromX
                : fromX + fromWidth - targetX;

            const start = {
                transform: `translateX(${fromX}px)`,
                width: `${fromWidth}px`
            };

            // При движении вправо фиксируется левая граница,
            // при движении влево — правая.
            const middle = movingRight
                ? {
                    transform: `translateX(${fromX}px)`,
                    width: `${stretchedWidth}px`
                }
                : {
                    transform: `translateX(${targetX}px)`,
                    width: `${stretchedWidth}px`
                };

            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                activeDotPill.style.transform = finish.transform;
                activeDotPill.style.width = finish.width;
                return;
            }

            // Пружинный отклик после перемещения: овал колеблется
            // вокруг базовой ширины, сохраняя центр на месте.
            const frames = [
                { ...start, offset: 0, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
                { ...middle, offset: 0.42, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
                { ...finish, offset: 0.46 }
            ];

            const springDuration = 550;
            const springSteps = 34;
            const amplitude = 7;
            const damping = 5.5;
            const frequency = 2 * Math.PI * 4.5;

            for (let i = 1; i <= springSteps; i++) {
                const t = (i / springSteps) * (springDuration / 1000);
                const oscillation =
                    amplitude * Math.exp(-damping * t) * Math.sin(frequency * t);

                const width = baseWidth + oscillation;
                const x = targetX + (baseWidth - width) / 2;

                frames.push({
                    transform: `translateX(${x}px)`,
                    width: `${width}px`,
                    offset: 0.46 + (i / springSteps) * 0.54
                });
            }

            activeDotPillAnimation = activeDotPill.animate(frames, {
                duration: 850,
                fill: "forwards"
            });

            activeDotPillAnimation.onfinish = () => {
                activeDotPill.style.transform = finish.transform;
                activeDotPill.style.width = finish.width;
                activeDotPillAnimation.cancel();
                activeDotPillAnimation = null;
            };
        }

        function activeDotPillPillReset() {
            if (activeDotPillAnimation) {
                activeDotPillAnimation.cancel();
                activeDotPillAnimation = null;
            }
        }

        function updateDots(previousIndex = null) {
            dotButtons.forEach((dot, index) => {
                const active = index === currentIndex;
                dot.style.opacity = active ? "1" : "0.75";
                dot.setAttribute("aria-current", active ? "true" : "false");
            });

            const activeDot = dotButtons[currentIndex];
            if (!activeDot) return;

            if (previousIndex !== null && previousIndex !== currentIndex) {
                animateActiveDotPill(previousIndex, currentIndex);
            } else {
                activeDotPillPillReset();
                activeDotPill.style.width = `${window.innerWidth <= 600 ? 18 : 22}px`;
                activeDotPill.style.transform = `translateX(${getActivePillX(activeDot)}px)`;
            }
        }

        function updateCounter() {
            counter.textContent = `${currentIndex + 1} / ${galleryLinks.length}`;
        }

        overlay.append(
            img,
            zoomControls,
            closeBtn,
            slideshowBtn,
            prev,
            next,
            counter,
            dots
        );

        document.body.appendChild(overlay);
        updateDots();


        /* ========================================================
           ПЕРЕЛИСТЫВАНИЕ
        ======================================================== */

        function showPrev() {

            if (!galleryLinks.length) return;

            const previousIndex = currentIndex;
            currentIndex =
                (currentIndex - 1 + galleryLinks.length)
                % galleryLinks.length;

            changeImage(galleryLinks[currentIndex].href, false);
            updateDots(previousIndex);
            updateCounter();
        }


        function showNext(useFade = false) {

            if (!galleryLinks.length) return;

            const previousIndex = currentIndex;
            currentIndex =
                (currentIndex + 1)
                % galleryLinks.length;

            changeImage(galleryLinks[currentIndex].href, useFade);
            updateDots(previousIndex);
            updateCounter();
        }


        /* ========================================================
           КНОПКИ
        ======================================================== */

        prev.onclick = () => {

            showPrev();

        };


        next.onclick = () => {

            showNext();

        };

        function stopSlideshow() {
            if (slideshowTimer !== null) {
                window.clearInterval(slideshowTimer);
                slideshowTimer = null;
            }
            slideshowRunning = false;
            slideshowBtn.textContent = "▶";
            slideshowBtn.style.paddingLeft = "2px";
            slideshowBtn.setAttribute("aria-label", "Start slideshow");
        }

        function startSlideshow() {
            if (galleryLinks.length < 2 || slideshowRunning) return;
            slideshowRunning = true;
            slideshowBtn.textContent = "Ⅱ";
            slideshowBtn.style.paddingLeft = "0";
            slideshowBtn.setAttribute("aria-label", "Pause slideshow");
            slideshowTimer = window.setInterval(() => showNext(true), 6400);
        }

        slideshowBtn.addEventListener("click", () => {
            if (slideshowRunning) {
                stopSlideshow();
            } else {
                startSlideshow();
            }
        });


        /* ========================================================
           КЛАВИАТУРА
        ======================================================== */

        function handleKey(e) {

            if (e.key === "ArrowLeft") {

                showPrev();

            }

            else if (e.key === "ArrowRight") {

                showNext();

            }

            else if (e.key === "+" || e.key === "=") {
                imageZoom = Math.min(MAX_ZOOM, +(imageZoom + ZOOM_STEP).toFixed(2));
                applyZoom();
            }
            else if (e.key === "-") {
                imageZoom = Math.max(MIN_ZOOM, +(imageZoom - ZOOM_STEP).toFixed(2));
                applyZoom();
            }
            else if (e.key === "Escape") {

                closeLightbox();

            }

        }


        document.addEventListener(
            "keydown",
            handleKey
        );


        /* ========================================================
           ЗАКРЫТИЕ
        ======================================================== */

        function closeLightbox() {

            stopSlideshow();
            document.removeEventListener(
                "keydown",
                handleKey
            );
            window.removeEventListener("resize", applyZoom);

            overlay.remove();

        }


        closeBtn.onclick =
            closeLightbox;


        /* ========================================================
           КЛИК ПО ФОНУ
        ======================================================== */

        overlay.addEventListener(
            "click",
            e => {

                if (e.target === overlay) {

                    closeLightbox();

                }

            }
        );

    }

});