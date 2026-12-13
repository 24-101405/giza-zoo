
(() => {
    "use strict";

    const footer = document.querySelector("#site-footer");

    if (!footer) return;

    const root = footer.dataset.root || "./";

    const discover = [
        ["Animals", "الحيوانات", "index.html#animals"],
        ["Habitats", "الموائل الطبيعية", "habitats.html"],
        ["Our Legacy", "إرثنا", "legacy.html"],
        ["Conservation", "حماية الطبيعة", "conservation.html"]
    ];

    const experience = [
        ["Augmented Reality", "الواقع المعزز", "experiences.html#ar"],
        ["Virtual Reality", "الواقع الافتراضي", "experiences.html#vr"],
        ["3D Explorer", "استكشاف ثلاثي الأبعاد", "experiences.html#3d"],
        ["Digital Field Guide", "الدليل الرقمي", "experiences.html#field-guide"]
    ];

    function renderLinks(items) {
        return items.map(([en, ar, url]) => `
            <a href="${root}${url}"
               data-en="${en}"
               data-ar="${ar}">
                ${en}
            </a>
        `).join("");
    }

    footer.classList.add("site-footer");

    footer.innerHTML = `
        <div class="footer-inner">

            <div class="footer-top">

                <div class="footer-brand-column">

                    <a class="footer-brand"
                       href="${root}index.html">
                        GIZA ZOO.
                    </a>

                    <p class="footer-tagline">
                        <span data-en="A living world."
                              data-ar="عالم ينبض بالحياة.">
                            A living world.
                        </span>

                        <span data-en="A new perspective."
                              data-ar="برؤية جديدة.">
                            A new perspective.
                        </span>
                    </p>

                    <p class="footer-location"
                       data-en="EST. 1891 / GIZA, EGYPT"
                       data-ar="تأسست عام ١٨٩١ / الجيزة، مصر">
                        EST. 1891 / GIZA, EGYPT
                    </p>

                    <a class="footer-official-link"
                       href="https://gizazoo.com/"
                       target="_blank"
                       rel="noopener noreferrer"
                       data-en="Official Zoo Website & Contact"
                       data-ar="الموقع الرسمي والتواصل">
                        Official Zoo Website & Contact
                    </a>

                </div>

                <div class="footer-column">

                    <h3 data-en="DISCOVER"
                        data-ar="اكتشف">
                        DISCOVER
                    </h3>

                    <nav aria-label="Discover"
                         data-label-en="Discover"
                         data-label-ar="اكتشف">
                        ${renderLinks(discover)}
                    </nav>

                </div>

                <div class="footer-column">

                    <h3 data-en="EXPERIENCE"
                        data-ar="التجارب">
                        EXPERIENCE
                    </h3>

                    <nav aria-label="Experiences"
                         data-label-en="Experiences"
                         data-label-ar="التجارب">
                        ${renderLinks(experience)}
                    </nav>

                </div>

            </div>

            <div class="footer-middle">

                <p data-en="THE ADVENTURE NEVER ENDS."
                   data-ar="المغامرة لا تنتهي أبداً.">
                    THE ADVENTURE NEVER ENDS.
                </p>

                <a class="back-to-top"
                   href="#main-content"
                   data-en="Back to Top"
                   data-ar="العودة إلى الأعلى">
                    Back to Top
                </a>

            </div>

            <p class="footer-display"
               data-en="WILD BY NATURE"
               data-ar="برية بطبيعتها">
                WILD BY NATURE
            </p>

            <div class="footer-bottom">

                <p data-en="2026 Wildlife Reimagined"
                   data-ar="٢٠٢٦ الحياة البرية برؤية جديدة">
                    2026 Wildlife Reimagined
                </p>

                <div class="footer-legal">

                    <button type="button"
                            data-dialog="credits"
                            data-en="Credits"
                            data-ar="حقوق العمل">
                        Credits
                    </button>

                    <button type="button"
                            data-dialog="accessibility"
                            data-en="Accessibility"
                            data-ar="إمكانية الوصول">
                        Accessibility
                    </button>

                    <button type="button"
                            data-dialog="sources"
                            data-en="Sources"
                            data-ar="المصادر">
                        Sources
                    </button>

                </div>

            </div>

        </div>

        <dialog class="footer-dialog"
                aria-labelledby="footer-dialog-title">

            <h2 id="footer-dialog-title"></h2>

            <div id="footer-dialog-content"></div>

            <form method="dialog">

                <button class="btn btn-primary"
                        data-en="Close"
                        data-ar="إغلاق">
                    Close
                </button>

            </form>

        </dialog>
    `;

    const content = {
        credits: {
            en: {
                title: "Credits",
                body: "Wildlife Reimagined is an educational website concept inspired by Giza Zoo. It is an academic project and is not the official zoo website. Selected visuals are AI-generated artistic interpretations."
            },
            ar: {
                title: "حقوق العمل",
                body: "الحياة البرية برؤية جديدة هو مشروع تعليمي مستوحى من حديقة حيوان الجيزة، وليس الموقع الرسمي للحديقة. بعض الصور تفسيرات فنية مولدة بالذكاء الاصطناعي."
            }
        },
        accessibility: {
            en: {
                title: "Accessibility",
                body: "This website supports keyboard navigation, responsive layouts, English and Arabic content, visible focus indicators and reduced-motion preferences. Use the Tab key to navigate interactive elements."
            },
            ar: {
                title: "إمكانية الوصول",
                body: "يدعم الموقع التنقل بلوحة المفاتيح والتصميم المتجاوب والمحتوى باللغتين العربية والإنجليزية ومؤشرات التركيز المرئية وتفضيلات تقليل الحركة."
            }
        },
        sources: {
            en: {
                title: "Sources",
                body: "Explore these resources for information about Giza Zoo, wildlife and conservation."
            },
            ar: {
                title: "المصادر",
                body: "استكشف هذه المصادر للحصول على معلومات عن حديقة حيوان الجيزة والحياة البرية وحماية الطبيعة."
            },
            links: [
                ["Giza Zoo", "https://gizazoo.com/"],
                ["IUCN Red List", "https://www.iucnredlist.org/"],
                ["World Association of Zoos and Aquariums", "https://www.waza.org/"]
            ]
        }
    };

    const dialog = footer.querySelector(".footer-dialog");
    const dialogTitle = footer.querySelector("#footer-dialog-title");
    const dialogContent = footer.querySelector("#footer-dialog-content");

    footer.querySelectorAll("[data-dialog]").forEach(button => {
        button.addEventListener("click", () => {
            const item = content[button.dataset.dialog];

            const lang = document.documentElement.lang === "ar"
                ? "ar"
                : "en";

            dialogTitle.textContent = item[lang].title;

            dialogContent.replaceChildren();

            const paragraph = document.createElement("p");
            paragraph.textContent = item[lang].body;

            dialogContent.append(paragraph);

            if (item.links) {
                item.links.forEach(([name, url]) => {
                    const link = document.createElement("a");

                    link.textContent = name;
                    link.href = url;
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";

                    dialogContent.append(link);
                });
            }

            dialog.showModal();
        });
    });

    dialog.addEventListener("click", event => {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    footer.querySelector(".back-to-top")
        .addEventListener("click", event => {
            event.preventDefault();

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? "instant" : "smooth"
            });
        });

    function translateFooter() {
        const lang = document.documentElement.lang === "ar"
            ? "ar"
            : "en";

        footer.querySelectorAll("[data-en][data-ar]")
            .forEach(element => {
                element.textContent = element.dataset[lang];
            });

        footer.querySelectorAll("[data-label-en][data-label-ar]")
            .forEach(element => {
                element.setAttribute(
                    "aria-label",
                    lang === "ar"
                        ? element.dataset.labelAr
                        : element.dataset.labelEn
                );
            });
    }

    document.addEventListener(
        "languagechange",
        translateFooter
    );

    translateFooter();

})();
