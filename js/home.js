(() => {
    "use strict";

    const gallery = document.querySelector(".habitat-gallery");

    if (!gallery) return;

    const habitats = [
        {
            id: "savannah",
            en: {
                name: "SAVANNAH",
                subtitle: "The Golden Grasslands",
                description: "Journey through open landscapes and discover the extraordinary wildlife that calls them home."
            },
            ar: {
                name: "السافانا",
                subtitle: "المراعي الذهبية",
                description: "انطلق عبر المساحات المفتوحة واكتشف الحياة البرية المذهلة التي تتخذ منها موطناً."
            }
        },
        {
            id: "amazonia",
            en: {
                name: "AMAZONIA",
                subtitle: "Into the Green",
                description: "Venture into lush tropical forests and discover a world overflowing with extraordinary biodiversity."
            },
            ar: {
                name: "الأمازون",
                subtitle: "في قلب الطبيعة الخضراء",
                description: "انطلق إلى الغابات الاستوائية الكثيفة واكتشف عالماً يزخر بالتنوع البيولوجي المذهل."
            }
        },
        {
            id: "wetlands",
            en: {
                name: "WETLANDS",
                subtitle: "Where Life Meets Water",
                description: "Explore the delicate balance between land and water, where remarkable wildlife finds food and shelter."
            },
            ar: {
                name: "الأراضي الرطبة",
                subtitle: "حيث تلتقي الحياة بالماء",
                description: "اكتشف التوازن الدقيق بين اليابسة والماء، حيث تجد الكائنات البرية غذاءها ومأواها."
            }
        },
        {
            id: "wild-egypt",
            en: {
                name: "WILD EGYPT",
                subtitle: "Beyond the Dunes",
                description: "Discover the remarkable animals adapted to Egypt's deserts, rocky landscapes and arid environments."
            },
            ar: {
                name: "براري مصر",
                subtitle: "ما وراء الكثبان",
                description: "اكتشف الحيوانات المذهلة التي تكيفت مع صحاري مصر وتضاريسها الصخرية وبيئاتها الجافة."
            }
        }
    ];

    const panels = [...document.querySelectorAll(".habitat-panel")];
    const tabs = [...document.querySelectorAll(".habitat-tab")];

    const name = document.querySelector("#habitat-name");
    const index = document.querySelector("#habitat-index");
    const description = document.querySelector("#habitat-description");

    const previous = document.querySelector("#habitat-prev");
    const next = document.querySelector("#habitat-next");

    let active = 0;
    let touchStart = 0;

    function renderHabitat() {
        const language = document.documentElement.lang === "ar"
            ? "ar"
            : "en";

        const habitat = habitats[active];
        const content = habitat[language];

        panels.forEach((panel, i) => {
            panel.classList.toggle("is-active", i === active);
            panel.setAttribute("aria-pressed", String(i === active));
            panel.setAttribute("aria-label", habitats[i][language].name);
        });

        tabs.forEach((tab, i) => {
            tab.classList.toggle("is-active", i === active);
            tab.setAttribute("aria-pressed", String(i === active));
        });

        const number = String(active + 1).padStart(2, "0");

        index.textContent = `${number} / 04 - ${content.subtitle}`;

        name.textContent = content.name;
        name.href = `habitats.html#${habitat.id}`;

        description.textContent = content.description;
    }

    function selectHabitat(number) {
        active = (number + habitats.length) % habitats.length;
        renderHabitat();
    }

    [...panels, ...tabs].forEach(element => {
        element.addEventListener("click", () => {
            selectHabitat(Number(element.dataset.habitat));
        });
    });

    previous.addEventListener("click", () => {
        selectHabitat(active - 1);
    });

    next.addEventListener("click", () => {
        selectHabitat(active + 1);
    });

    gallery.addEventListener("keydown", event => {
        const rtl = document.documentElement.dir === "rtl";

        if (event.key === "ArrowRight") {
            event.preventDefault();
            selectHabitat(active + (rtl ? -1 : 1));
            panels[active].focus();
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            selectHabitat(active + (rtl ? 1 : -1));
            panels[active].focus();
        }
    });

    gallery.addEventListener("touchstart", event => {
        touchStart = event.changedTouches[0].clientX;
    }, { passive: true });

    gallery.addEventListener("touchend", event => {
        const distance = touchStart - event.changedTouches[0].clientX;
        const rtl = document.documentElement.dir === "rtl";

        if (Math.abs(distance) > 50) {
            const direction = distance > 0 ? 1 : -1;
            selectHabitat(active + direction * (rtl ? -1 : 1));
        }
    }, { passive: true });

    document.addEventListener("languagechange", renderHabitat);

    renderHabitat();
})();



(() => {
    "use strict";

    const items = document.querySelectorAll(
        ".conservation-item"
    );

    items.forEach(item => {
        item.addEventListener("toggle", () => {
            if (!item.open) return;

            items.forEach(other => {
                if (other !== item) {
                    other.open = false;
                }
            });
        });
    });

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll(`
        .legacy-title,
        .legacy-description,
        .legacy-polaroid,
        .home-habitats .home-section-title,
        .habitat-gallery,
        .animals-heading,
        .animal-strip,
        .xr-introduction,
        .xr-card,
        .xr-title,
        .conservation-title,
        .conservation-description,
        .conservation-accordion,
        .adventure-content
    `);

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add("is-revealed");

            observer.unobserve(entry.target);
        });
    }, {
        threshold: 0.08
    });

    elements.forEach(element => {
        const rect = element.getBoundingClientRect();

        if (rect.top < window.innerHeight) return;

        element.classList.add("scroll-reveal");

        observer.observe(element);
    });

    const strips = document.querySelectorAll(".animal-strip");

    strips.forEach((strip, index) => {
        strip.style.setProperty(
            "--reveal-delay",
            `${index * 70}ms`
        );
    });

    const xrCards = document.querySelectorAll(".xr-card");

    xrCards.forEach((card, index) => {
        card.style.setProperty(
            "--reveal-delay",
            `${index * 140}ms`
        );
    });

    reducedMotion.addEventListener("change", event => {
        if (!event.matches) return;

        observer.disconnect();

        elements.forEach(element => {
            element.classList.remove("scroll-reveal");
        });
    });

})();
