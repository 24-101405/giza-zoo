
(() => {
    "use strict";

    const header = document.querySelector("#site-header");

    if (!header || header.dataset.initialized === "true") return;

    header.dataset.initialized = "true";

    const root = header.dataset.root || "./";

    const pages = [
        {
            en: "Habitats",
            ar: "الموائل الطبيعية",
            url: "habitats.html"
        },
        {
            en: "Experiences",
            ar: "التجارب",
            url: "experiences.html"
        },
        {
            en: "Our Legacy",
            ar: "إرثنا",
            url: "legacy.html"
        },
        {
            en: "Conservation",
            ar: "حماية الطبيعة",
            url: "conservation.html"
        }
    ];

   
const animals = [
    { en: "Lion", ar: "الأسد", id: "lion" },
    { en: "Elephant", ar: "الفيل", id: "elephant" },
    { en: "Giraffe", ar: "الزرافة", id: "giraffe" },
    { en: "Tiger", ar: "النمر", id: "tiger" },
    { en: "Zebra", ar: "الحمار الوحشي", id: "zebra" },
    { en: "Hyena", ar: "الضبع", id: "hyena" },
    { en: "Hippo", ar: "فرس النهر", id: "hippo" },
    { en: "Capybara", ar: "الكابيبارا", id: "capybara" },
    { en: "Flamingo", ar: "النحام", id: "flamingo" },
    { en: "Egyptian Vulture", ar: "الرخمة المصرية", id: "vulture" }
];


    const icons = {
        chevron: `
            <svg class="dropdown-chevron"
                 viewBox="0 0 24 24"
                 fill="none"
                 aria-hidden="true">
                <path d="M6 9L12 15L18 9"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"/>
            </svg>
        `,

        menu: `
            <svg viewBox="0 0 24 24"
                 fill="none"
                 aria-hidden="true">
                <path d="M3 8H21M3 16H21"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"/>
            </svg>
        `,

        close: `
            <svg viewBox="0 0 24 24"
                 fill="none"
                 aria-hidden="true">
                <path d="M6 6L18 18M18 6L6 18"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"/>
            </svg>
        `,

        arrow: `
            <svg viewBox="0 0 24 24"
                 fill="none"
                 aria-hidden="true">
                <path d="M7 17L17 7M7 7H17V17"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"/>
            </svg>
        `
    };

    function createLink(item, className = "") {
        return `
            <a class="${className}"
               href="${root}${item.url}"
               data-en="${item.en}"
               data-ar="${item.ar}"
               dir="auto">
                ${item.en}
            </a>
        `;
    }

    const animalLinks = animals.map(animal =>
        createLink({
            en: animal.en,
            ar: animal.ar,
            url: `animal.html?id=${animal.id}`})
    );

    header.classList.add("site-header");
    header.setAttribute("dir", "ltr");

    header.innerHTML = `
        <div class="nav-shell" dir="ltr">

            <nav class="desktop-nav"
                 aria-label="Main navigation"
                 data-label-en="Main navigation"
                 data-label-ar="القائمة الرئيسية"
                 dir="ltr">

                <div class="nav-dropdown">

                    <button class="dropdown-trigger"
                            type="button"
                            aria-expanded="false"
                            aria-controls="animal-dropdown">

                        <span data-en="Animals"
                              data-ar="الحيوانات"
                              dir="auto">
                            Animals
                        </span>

                        ${icons.chevron}

                    </button>

                    <ul class="dropdown-panel"
                        id="animal-dropdown"
                        inert>

                        ${animalLinks.map(link =>
                            `<li>${link}</li>`
                        ).join("")}

                    </ul>

                </div>

                ${pages.map(page =>
                    createLink(page, "nav-link")
                ).join("")}

            </nav>

            <div class="nav-actions" dir="ltr">

                <a href="${root}booking.html"
                   class="nav-booking-cta"
                   aria-label="Book your visit">

                    <span class="nav-booking-full" data-en="BOOK TICKETS"
                          data-ar="احجز تذكرتك"
                          dir="auto">
                        BOOK TICKETS
                    </span>
                    <span class="nav-booking-short" data-en="BOOK" data-ar="احجز" dir="auto">BOOK</span>

                    ${icons.arrow}

                </a>

                <button class="language-switch"
                        type="button"
                        aria-label="Switch to Arabic"
                        lang="ar">
                    العربية
                </button>

                <button class="menu-toggle"
                        type="button"
                        aria-label="Open navigation"
                        data-label-en="Open navigation"
                        data-label-ar="فتح القائمة"
                        aria-expanded="false"
                        aria-controls="mobile-drawer">
                    ${icons.menu}
                </button>

            </div>

            <a href="${root}index.html"
               class="nav-brand"
               aria-label="Giza Zoo home"
               data-label-en="Giza Zoo home"
               data-label-ar="الصفحة الرئيسية لحديقة الجيزة">
                GIZA ZOO.
            </a>

        </div>

        <dialog class="mobile-drawer"
                id="mobile-drawer"
                aria-labelledby="drawer-title">

            <div class="drawer-panel" dir="auto">

                <div class="drawer-header">

                    <a href="${root}index.html"
                       class="nav-brand">
                        GIZA ZOO.
                    </a>

                    <button class="drawer-close"
                            type="button"
                            aria-label="Close navigation"
                            data-label-en="Close navigation"
                            data-label-ar="إغلاق القائمة">
                        ${icons.close}
                    </button>

                </div>

                <p class="drawer-label"
                   id="drawer-title"
                   data-en="Explore the zoo"
                   data-ar="استكشف الحديقة">
                    Explore the zoo
                </p>

                <nav class="drawer-nav"
                     aria-label="Mobile navigation"
                     data-label-en="Mobile navigation"
                     data-label-ar="قائمة الهاتف">

                    ${createLink({
                        en: "Home",
                        ar: "الرئيسية",
                        url: "index.html"
                    }, "drawer-link")}

                    <details class="drawer-animals">

                        <summary>
                            <span data-en="Animals"
                                  data-ar="الحيوانات">
                                Animals
                            </span>

                            ${icons.chevron}
                        </summary>

                        <div class="drawer-animal-list">
                            ${animalLinks.join("")}
                        </div>

                    </details>

                    ${pages.map(page =>
                        createLink(page, "drawer-link")
                    ).join("")}

                    <a href="${root}booking.html"
                       class="drawer-booking-cta"
                       data-en="BOOK YOUR VISIT"
                       data-ar="احجز زيارتك">
                        BOOK YOUR VISIT
                        ${icons.arrow}
                    </a>

                </nav>

                <div class="drawer-footer">
                    <p data-en="Wild by nature."
                       data-ar="برية بطبيعتها.">
                        Wild by nature.
                    </p>
                </div>

            </div>

        </dialog>
    `;

    const dropdown = header.querySelector(".nav-dropdown");
    const trigger = header.querySelector(".dropdown-trigger");
    const dropdownPanel = header.querySelector(".dropdown-panel");

    const menuToggle = header.querySelector(".menu-toggle");
    const drawer = header.querySelector(".mobile-drawer");
    const closeButton = header.querySelector(".drawer-close");
    const languageButton = header.querySelector(".language-switch");

    const desktopBreakpoint = window.matchMedia("(min-width: 992px)");

    let currentLanguage = "en";

    try {
        currentLanguage =
            localStorage.getItem("giza-language") === "ar"
                ? "ar"
                : "en";
    } catch {
        currentLanguage = "en";
    }

    function normalizePath(path) {
        return path
            .replace(/\/index\.html$/, "/")
            .replace(/\/$/, "");
    }

   
function updateActiveLinks() {
    const currentUrl = new URL(window.location.href);

    header.querySelectorAll("a[href]").forEach(link => {
        const linkUrl = new URL(link.href);

        const samePath =
            normalizePath(linkUrl.pathname) ===
            normalizePath(currentUrl.pathname);

        const sameAnimal =
            linkUrl.searchParams.get("id") ===
            currentUrl.searchParams.get("id");

        if (samePath && sameAnimal) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}


    function updateHeader() {
        header.classList.toggle(
            "is-scrolled",
            window.scrollY > 70
        );
    }

    function setDropdown(open) {
        dropdown.classList.toggle("is-open", open);

        trigger.setAttribute(
            "aria-expanded",
            String(open)
        );

        dropdownPanel.inert = !open;
    }

    function openMenu() {
        if (drawer.open) return;

        setDropdown(false);

        if (typeof drawer.showModal === "function") {
            drawer.showModal();
        } else {
            drawer.setAttribute("open", "");
        }

        document.body.classList.add("menu-open");

        menuToggle.setAttribute("aria-expanded", "true");

        closeButton.focus();
    }

    function closeMenu() {
        if (drawer.open) {
            drawer.close();
        } else {
            drawer.removeAttribute("open");
            document.body.classList.remove("menu-open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    }

    function updateLanguage(language) {
        if (!["en", "ar"].includes(language)) return;

        currentLanguage = language;

        document.documentElement.lang = language;
        document.documentElement.dir =
            language === "ar" ? "rtl" : "ltr";

        document.querySelectorAll("[data-en][data-ar]").forEach(element => {
            element.textContent = element.dataset[language];
        });

        document.querySelectorAll("[data-label-en][data-label-ar]").forEach(element => {
            element.setAttribute(
                "aria-label",
                language === "ar"
                    ? element.dataset.labelAr
                    : element.dataset.labelEn
            );
        });

        languageButton.innerHTML = language === "en"
            ? '<span class="nav-lang-full">العربية</span><span class="nav-lang-short" aria-hidden="true">ع</span>'
            : '<span class="nav-lang-full">English</span><span class="nav-lang-short" aria-hidden="true">EN</span>';

        languageButton.setAttribute(
            "lang",
            language === "en" ? "ar" : "en"
        );

        languageButton.setAttribute(
            "aria-label",
            language === "en"
                ? "Switch to Arabic"
                : "التبديل إلى الإنجليزية"
        );

        languageButton.setAttribute(
            "aria-pressed",
            String(language === "ar")
        );

        header.setAttribute("dir", "ltr");

        header.querySelector(".nav-shell").setAttribute("dir", "ltr");
        header.querySelector(".desktop-nav").setAttribute("dir", "ltr");
        header.querySelector(".nav-actions").setAttribute("dir", "ltr");
        header.querySelector(".drawer-panel").setAttribute("dir", language === "ar" ? "rtl" : "ltr");
        header.querySelector(".nav-booking-cta").setAttribute("aria-label", language === "ar" ? "احجز زيارتك" : "Book your visit");

        try {
            localStorage.setItem("giza-language", language);
        } catch {
        }

        document.dispatchEvent(
            new CustomEvent("languagechange", {
                detail: { language }
            })
        );
    }

    trigger.addEventListener("click", () => {
        const isOpen = dropdown.classList.contains("is-open");
        setDropdown(!isOpen);
    });

    document.addEventListener("click", event => {
        if (!dropdown.contains(event.target)) {
            setDropdown(false);
        }
    });

    dropdown.addEventListener("focusout", event => {
        if (!dropdown.contains(event.relatedTarget)) {
            setDropdown(false);
        }
    });

    menuToggle.addEventListener("click", openMenu);

    closeButton.addEventListener("click", closeMenu);

    drawer.addEventListener("close", () => {
        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");

        if (menuToggle.getClientRects().length) {
            menuToggle.focus();
        }
    });

    drawer.addEventListener("click", event => {
        if (event.target === drawer) {
            closeMenu();
        }
    });

    drawer.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    drawer.querySelectorAll(".drawer-animal-list a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    languageButton.addEventListener("click", () => {
        updateLanguage(
            currentLanguage === "en" ? "ar" : "en"
        );
    });

    document.addEventListener("keydown", event => {
        if (event.key !== "Escape") return;

        if (dropdown.classList.contains("is-open")) {
            setDropdown(false);
            trigger.focus();
        }

        if (drawer.open) {
            closeMenu();
        }
    });

    desktopBreakpoint.addEventListener("change", event => {
        if (event.matches) {
            closeMenu();
        } else {
            setDropdown(false);
        }
    });

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();
    updateActiveLinks();
    updateLanguage(currentLanguage);

})();
