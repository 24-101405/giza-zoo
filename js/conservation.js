(() => {
    "use strict";

    const actions = [
        {
            icon: "recycle.svg",
            title: {
                en: "REDUCE WASTE.",
                ar: "قلل النفايات."
            },
            description: {
                en: "Reducing waste helps prevent pollution and protects wildlife from harmful materials.",
                ar: "يساعد تقليل النفايات على منع التلوث وحماية الحياة البرية من المواد الضارة."
            },
            tips: {
                en: [
                    "Choose reusable bottles and shopping bags.",
                    "Avoid unnecessary single-use plastics.",
                    "Separate recyclable materials whenever possible."
                ],
                ar: [
                    "استخدم الزجاجات وحقائب التسوق القابلة لإعادة الاستخدام.",
                    "تجنب المنتجات البلاستيكية أحادية الاستخدام.",
                    "افصل المواد القابلة لإعادة التدوير كلما أمكن."
                ]
            }
        },
        {
            icon: "water-drop.svg",
            title: {
                en: "SAVE WATER.",
                ar: "وفر المياه."
            },
            description: {
                en: "Freshwater is essential for wildlife, healthy habitats and human communities.",
                ar: "المياه العذبة ضرورية للحياة البرية والموائل الصحية والمجتمعات البشرية."
            },
            tips: {
                en: [
                    "Turn off taps when they are not needed.",
                    "Repair leaking pipes and faucets.",
                    "Use water responsibly when gardening."
                ],
                ar: [
                    "أغلق الصنابير عند عدم الحاجة إليها.",
                    "أصلح تسربات الأنابيب والصنابير.",
                    "استخدم المياه بمسؤولية عند ري النباتات."
                ]
            }
        },
        {
            icon: "leaf.svg",
            title: {
                en: "RESPECT NATURE.",
                ar: "احترم الطبيعة."
            },
            description: {
                en: "Responsible behavior in natural environments helps wildlife live without unnecessary disturbance.",
                ar: "يساعد السلوك المسؤول في البيئات الطبيعية الحيوانات على العيش دون إزعاج غير ضروري."
            },
            tips: {
                en: [
                    "Observe wildlife from a safe distance.",
                    "Never feed wild animals without expert guidance.",
                    "Leave natural spaces clean and undisturbed."
                ],
                ar: [
                    "راقب الحيوانات البرية من مسافة آمنة.",
                    "لا تطعم الحيوانات البرية دون إرشادات المختصين.",
                    "اترك الأماكن الطبيعية نظيفة دون إزعاج."
                ]
            }
        },
        {
            icon: "shopping-bag.svg",
            title: {
                en: "AVOID ILLEGAL WILDLIFE TRADE.",
                ar: "تجنب التجارة غير المشروعة."
            },
            description: {
                en: "Responsible purchasing can help reduce demand for illegally traded wildlife and wildlife products.",
                ar: "يمكن للشراء المسؤول أن يقلل الطلب على الحيوانات البرية ومنتجاتها المتداولة بصورة غير مشروعة."
            },
            tips: {
                en: [
                    "Avoid products made from illegally sourced wildlife.",
                    "Check the origin and legality of animal products.",
                    "Report suspected illegal wildlife trading to the relevant authorities."
                ],
                ar: [
                    "تجنب المنتجات المصنوعة من حيوانات برية ذات مصادر غير قانونية.",
                    "تحقق من مصدر المنتجات الحيوانية وقانونيتها.",
                    "أبلغ الجهات المختصة عن حالات الاتجار غير المشروع المشتبه بها."
                ]
            }
        },
        {
            icon: "book-open.svg",
            title: {
                en: "LEARN ABOUT ENDANGERED SPECIES.",
                ar: "تعرف على الأنواع المهددة."
            },
            description: {
                en: "Understanding wildlife is an important first step toward protecting it.",
                ar: "فهم الحياة البرية خطوة أولى مهمة نحو حمايتها."
            },
            tips: {
                en: [
                    "Explore reliable wildlife education resources.",
                    "Learn about local and global endangered species.",
                    "Discover how different species support their ecosystems."
                ],
                ar: [
                    "استكشف المصادر الموثوقة للتعلم عن الحياة البرية.",
                    "تعرف على الأنواع المهددة محليًا وعالميًا.",
                    "اكتشف كيف تدعم الأنواع المختلفة نظمها البيئية."
                ]
            }
        },
        {
            icon: "speaker.svg",
            title: {
                en: "SPREAD AWARENESS.",
                ar: "انشر الوعي."
            },
            description: {
                en: "Sharing accurate information encourages more people to care about wildlife and conservation.",
                ar: "تشجع مشاركة المعلومات الدقيقة المزيد من الأشخاص على الاهتمام بالحياة البرية وحمايتها."
            },
            tips: {
                en: [
                    "Share verified conservation information.",
                    "Encourage friends and family to reduce waste.",
                    "Support responsible wildlife education initiatives."
                ],
                ar: [
                    "شارك معلومات موثوقة حول الحفاظ على الطبيعة.",
                    "شجع الأصدقاء والعائلة على تقليل النفايات.",
                    "ادعم المبادرات المسؤولة للتوعية بالحياة البرية."
                ]
            }
        }
    ];

    const actionGrid = document.querySelector("#cv-action-grid");
    const dialog = document.querySelector("#cv-action-dialog");
    const dialogIcon = document.querySelector("#cv-dialog-icon");
    const dialogTitle = document.querySelector("#cv-dialog-title");
    const dialogDescription = document.querySelector("#cv-dialog-description");
    const dialogTips = document.querySelector("#cv-dialog-tips");
    const dialogClose = document.querySelector("#cv-dialog-close");
    const dialogDone = document.querySelector("#cv-dialog-done");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let selectedAction = 0;
    let previousFocus = null;

    function language() {
        return document.documentElement.lang === "ar"
            ? "ar"
            : "en";
    }

    function translate(en, ar) {
        return language() === "ar" ? ar : en;
    }

    function renderActions() {
        const lang = language();

        actionGrid.innerHTML = actions.map((action, index) => `
            <button type="button"
                    class="cv-action-card"
                    data-action="${index}"
                    aria-haspopup="dialog">

                <span class="cv-action-icon">
                    <img src="assets/icons/${action.icon}"
                         alt=""
                         loading="lazy">
                </span>

                <h3>${action.title[lang]}</h3>

                <span class="cv-action-arrow"
                      aria-hidden="true">↗</span>

            </button>
        `).join("");
    }

    function renderDialog() {
        const action = actions[selectedAction];
        const lang = language();

        dialogIcon.innerHTML = `
            <img src="assets/icons/${action.icon}"
                 alt="">
        `;

        dialogTitle.textContent = action.title[lang];

        dialogDescription.textContent =
            action.description[lang];

        dialogTips.innerHTML = action.tips[lang]
            .map(tip => `<li>${tip}</li>`)
            .join("");
    }

    function openAction(index) {
        selectedAction = index;
        previousFocus = document.activeElement;

        renderDialog();

        dialog.showModal();
        dialogClose.focus();

        if (window.gsap && !reducedMotion.matches) {
            gsap.fromTo(
                ".cv-dialog-content",
                {
                    opacity: 0,
                    y: 20
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.35,
                    ease: "power2.out",
                    clearProps: "opacity,transform"
                }
            );
        }
    }

    function closeDialog() {
        if (dialog.open) {
            dialog.close();
        }
    }

    actionGrid.addEventListener("click", event => {
        const button = event.target.closest("[data-action]");

        if (!button) return;

        openAction(Number(button.dataset.action));
    });

    dialogClose.addEventListener("click", closeDialog);
    dialogDone.addEventListener("click", closeDialog);

    dialog.addEventListener("click", event => {
        if (event.target === dialog) {
            closeDialog();
        }
    });

    dialog.addEventListener("close", () => {
        if (previousFocus && previousFocus.isConnected) {
            previousFocus.focus();
        } else {
            actionGrid.querySelector(
                `[data-action="${selectedAction}"]`
            )?.focus();
        }
    });

    const threatButtons = document.querySelectorAll(
        ".cv-threat-toggle"
    );

    threatButtons.forEach(button => {
        button.addEventListener("click", () => {
            const expanded =
                button.getAttribute("aria-expanded") === "true";

            threatButtons.forEach(otherButton => {
                otherButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                document.getElementById(
                    otherButton.getAttribute("aria-controls")
                ).hidden = true;
            });

            if (!expanded) {
                const panel = document.getElementById(
                    button.getAttribute("aria-controls")
                );

                button.setAttribute("aria-expanded", "true");
                panel.hidden = false;

                if (window.gsap && !reducedMotion.matches) {
                    gsap.fromTo(
                        panel,
                        {
                            opacity: 0,
                            y: -8
                        },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.3,
                            clearProps: "opacity,transform"
                        }
                    );
                }
            }

            if (window.ScrollTrigger) {
                ScrollTrigger.refresh();
            }
        });
    });

    function updateLanguage() {
        const lang = language();

        document.querySelectorAll(
            ".conservation-page [data-en][data-ar], .cv-action-dialog [data-en][data-ar]"
        ).forEach(element => {
            element.textContent = element.dataset[lang];
        });

        document.title = translate(
            "Wildlife Conservation | Giza Zoo",
            "حماية الحياة البرية | حديقة حيوان الجيزة"
        );

        dialogClose.setAttribute(
            "aria-label",
            translate("Close", "إغلاق")
        );

        const existingCards = actionGrid.querySelectorAll(
            ".cv-action-card"
        );

        if (existingCards.length) {
            existingCards.forEach((card, index) => {
                card.querySelector("h3").textContent =
                    actions[index].title[lang];
            });
        } else {
            renderActions();
        }

        if (dialog.open) {
            renderDialog();
        }
    }

    const observer = new MutationObserver(updateLanguage);

    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
    });

    function initializeAnimations() {
        if (
            !window.gsap ||
            !window.ScrollTrigger ||
            reducedMotion.matches
        ) return;

        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".cv-hero-image", {
            scale: 1.04,
            duration: 1.6,
            ease: "power2.out"
        });

        gsap.from(
            [
                ".cv-scroll",
                ".cv-hero-heading p",
                ".cv-hero-heading h1"
            ],
            {
                opacity: 0,
                y: 30,
                duration: 0.9,
                stagger: 0.15,
                ease: "power3.out",
                clearProps: "opacity,transform"
            }
        );

        gsap.to(".cv-hero-image", {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
                trigger: ".cv-hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        gsap.utils.toArray(".cv-reveal")
            .forEach(element => {
                gsap.from(element, {
                    opacity: 0,
                    y: 35,
                    duration: 0.85,
                    ease: "power3.out",
                    clearProps: "opacity,transform",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 90%",
                        once: true
                    }
                });
            });

        gsap.from(".cv-action-card", {
            opacity: 0,
            y: 25,
            stagger: 0.08,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
                trigger: ".cv-action-grid",
                start: "top 85%",
                once: true
            }
        });

        gsap.to(".cv-closing-image", {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
                trigger: ".cv-closing",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    }

    updateLanguage();
    initializeAnimations();

})();