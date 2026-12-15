(() => {
    "use strict";

    const destinations = [
        {
            en: "SAVANNAH",
            ar: "السافانا",
            image: "image-36.webp",
            target: "#savannah"
        },
        {
            en: "AMAZONIA",
            ar: "الأمازون",
            image: "image-39.webp",
            target: "#amazonia"
        },
        {
            en: "WETLANDS",
            ar: "الأراضي الرطبة",
            image: "image-41.webp",
            target: "#wetlands"
        },
        {
            en: "WILD EGYPT",
            ar: "براري مصر",
            image: "image-43.webp",
            target: "#wild-egypt"
        }
    ];

    const markers = [
        ...document.querySelectorAll(".map-marker")
    ];

    const map = document.querySelector(".habitat-map-art");
    const preview = document.querySelector("#map-preview");
    const previewImage = document.querySelector("#map-preview-image");
    const previewName = document.querySelector("#map-preview-name");

    let activeMap = -1;

    function getLanguage() {
        return document.documentElement.lang === "ar"
            ? "ar"
            : "en";
    }

    function renderMap() {
        const language = getLanguage();

        markers.forEach((marker, index) => {
            const active = index === activeMap;

            marker.classList.toggle("is-active", active);

            marker.setAttribute(
                "aria-expanded",
                String(active)
            );

            marker.setAttribute(
                "aria-label",
                destinations[index][language]
            );
        });

        if (activeMap === -1) {
            preview.hidden = true;
            return;
        }

        const destination = destinations[activeMap];

        previewImage.src = `assets/images/${destination.image}`;
        previewImage.alt = destination[language];
        previewName.textContent = destination[language];
        preview.href = destination.target;
        preview.hidden = false;
    }

    markers.forEach((marker, index) => {
        marker.addEventListener("click", () => {
            activeMap = activeMap === index ? -1 : index;
            renderMap();
        });
    });

    document.addEventListener("click", event => {
        if (!map.contains(event.target)) {
            activeMap = -1;
            renderMap();
        }
    });

    preview.addEventListener("click", () => {
        activeMap = -1;
        renderMap();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && activeMap !== -1) {
            const marker = markers[activeMap];

            activeMap = -1;
            renderMap();
            marker.focus();
        }
    });

    const scenes = [
        {
            en: "Savannah Expedition",
            ar: "رحلة السافانا",
            image: "image-64.webp"
        },
        {
            en: "Amazonia Expedition",
            ar: "رحلة الأمازون",
            image: "image-54.webp"
        },
        {
            en: "Wild Egypt Expedition",
            ar: "رحلة براري مصر",
            image: "image 61.jpg"
        }
    ];

    const viewer = document.querySelector("#virtual-viewer");

    const background = document.querySelector(
        "#virtual-background"
    );

    const sceneName = document.querySelector(
        "#virtual-scene-name"
    );

    const tabs = [
        ...document.querySelectorAll(".virtual-tab")
    ];

    let activeScene = 0;
    let pan = 0;
    let startX = 0;
    let startPan = 0;
    let dragging = false;

    function setPan(value) {
        const limit = viewer.clientWidth * 0.07;

        pan = Math.max(-limit, Math.min(limit, value));

        background.style.setProperty(
            "--pan",
            `${pan}px`
        );
    }

    function renderScene() {
        const scene = scenes[activeScene];
        const language = getLanguage();

        background.src = `assets/images/${scene.image}`;
        background.alt = scene[language];
        sceneName.textContent = scene[language];

        tabs.forEach((tab, index) => {
            const active = index === activeScene;

            tab.classList.toggle("is-active", active);

            tab.setAttribute(
                "aria-pressed",
                String(active)
            );
        });
    }

    function selectScene(index) {
        activeScene = index;
        setPan(0);
        renderScene();
    }

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            selectScene(Number(tab.dataset.virtual));
        });
    });

    document.querySelectorAll("[data-scene]")
        .forEach(link => {
            link.addEventListener("click", () => {
                selectScene(Number(link.dataset.scene));
            });
        });

    viewer.addEventListener("pointerdown", event => {
        if (event.target.closest("button, a")) return;

        if (event.pointerType === "mouse" && event.button !== 0) {
            return;
        }

        dragging = true;
        startX = event.clientX;
        startPan = pan;

        viewer.classList.add("is-dragging");
        viewer.setPointerCapture(event.pointerId);
    });

    viewer.addEventListener("pointermove", event => {
        if (!dragging) return;

        setPan(startPan + (event.clientX - startX) * 0.6);
    });

    function stopDragging() {
        dragging = false;
        viewer.classList.remove("is-dragging");
    }

    viewer.addEventListener("pointerup", stopDragging);
    viewer.addEventListener("pointercancel", stopDragging);
    viewer.addEventListener("lostpointercapture", stopDragging);

    document.querySelector("#pan-left")
        .addEventListener("click", () => {
            setPan(pan + 40);
        });

    document.querySelector("#pan-right")
        .addEventListener("click", () => {
            setPan(pan - 40);
        });

    document.querySelector("#pan-reset")
        .addEventListener("click", () => {
            setPan(0);
        });

    window.addEventListener("resize", () => {
        setPan(pan);
    });

    document.addEventListener("languagechange", () => {
        renderMap();
        renderScene();
    });

    renderMap();
    renderScene();

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (
        !reducedMotion.matches &&
        "IntersectionObserver" in window
    ) {
        const elements = document.querySelectorAll(`
            .map-heading,
            .habitat-map-art,
            .feature-art,
            .feature-details,
            .virtual-heading
        `);

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, {
            threshold: 0.08
        });

        elements.forEach(element => {
            if (
                element.getBoundingClientRect().top <
                window.innerHeight
            ) return;

            element.classList.add("habitat-reveal");
            observer.observe(element);
        });

        reducedMotion.addEventListener("change", event => {
            if (!event.matches) return;

            observer.disconnect();

            elements.forEach(element => {
                element.classList.remove("habitat-reveal");
            });
        });
    }

})();