(() => {
    "use strict";

    const milestones = [
        {
            image: "image-98.webp",
            title: {
                en: "THE BEGINNING",
                ar: "البداية"
            },
            description: {
                en: "Giza Zoo officially opens on March 1, 1891.",
                ar: "افتتحت حديقة حيوان الجيزة رسميًا في الأول من مارس عام ١٨٩١."
            }
        },
        {
            image: "2.webp",
            title: {
                en: "A HOME FOR KNOWLEDGE",
                ar: "موطن للمعرفة"
            },
            description: {
                en: "The Zoological Museum is established, preserving knowledge of the natural world.",
                ar: "تأسس متحف الحيوان للحفاظ على المعرفة بالعالم الطبيعي."
            }
        },
        {
            image: "image-100.webp",
            title: {
                en: "A TURNING POINT",
                ar: "نقطة تحول"
            },
            description: {
                en: "Giza Zoo loses its WAZA membership, highlighting the need for improved animal welfare and conservation standards.",
                ar: "فقدت حديقة حيوان الجيزة عضويتها في الرابطة العالمية لحدائق الحيوان، مما أبرز الحاجة إلى تحسين معايير رعاية الحيوانات والحفاظ على الطبيعة."
            }
        },
        {
            image: "image-101.webp",
            title: {
                en: "A NEW CHAPTER",
                ar: "فصل جديد"
            },
            description: {
                en: "A major redevelopment project begins, aiming to modernize the zoo while preserving its historic identity.",
                ar: "بدأ مشروع تطوير شامل بهدف تحديث الحديقة مع الحفاظ على هويتها التاريخية."
            }
        },
        {
            image: "image-107.webp",
            title: {
                en: "THE FUTURE IS WILD",
                ar: "مستقبل الحياة البرية"
            },
            description: {
                en: "A vision for immersive discovery, improved wildlife habitats and meaningful conservation education.",
                ar: "رؤية مستقبلية لتجارب اكتشاف غامرة وموائل أفضل للحيوانات وتعليم هادف حول الحفاظ على الطبيعة."
            }
        }
    ];

    const timelineImage = document.querySelector("#legacy-timeline-image");
    const timelineTitle = document.querySelector("#legacy-timeline-title");
    const timelineDescription = document.querySelector("#legacy-timeline-description");

    const yearButtons = Array.from(
        document.querySelectorAll(".legacy-year-button")
    );

    const previousButton = document.querySelector("#legacy-previous");
    const nextButton = document.querySelector("#legacy-next");

    const comparisonStage = document.querySelector("#legacy-comparison-stage");
    const comparisonRange = document.querySelector("#legacy-comparison-range");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let selectedMilestone = 0;

    function language() {
        return document.documentElement.lang === "ar"
            ? "ar"
            : "en";
    }

    function translate(en, ar) {
        return language() === "ar" ? ar : en;
    }

    function renderMilestone(animate = false) {
        const milestone = milestones[selectedMilestone];
        const lang = language();

        const source = `assets/images/${milestone.image}`;

        if (timelineImage.getAttribute("src") !== source) {
            timelineImage.setAttribute("src", source);
        }

        timelineImage.alt = milestone.title[lang];
        timelineTitle.textContent = milestone.title[lang];
        timelineDescription.textContent = milestone.description[lang];

        yearButtons.forEach((button, index) => {
            const active = index === selectedMilestone;

            button.classList.toggle("is-active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );
        });

        previousButton.disabled = selectedMilestone === 0;

        nextButton.disabled =
            selectedMilestone === milestones.length - 1;

        if (
            animate &&
            window.gsap &&
            !reducedMotion.matches
        ) {
            gsap.fromTo(
                [timelineImage, timelineTitle, timelineDescription],
                {
                    opacity: 0,
                    y: 12
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.45,
                    stagger: 0.07,
                    ease: "power2.out",
                    overwrite: true
                }
            );
        }
    }

    function selectMilestone(index) {
        if (
            index < 0 ||
            index >= milestones.length ||
            index === selectedMilestone
        ) return;

        selectedMilestone = index;

        renderMilestone(true);
    }

    yearButtons.forEach(button => {
        button.addEventListener("click", () => {
            selectMilestone(Number(button.dataset.year));
        });
    });

    previousButton.addEventListener("click", () => {
        selectMilestone(selectedMilestone - 1);
    });

    nextButton.addEventListener("click", () => {
        selectMilestone(selectedMilestone + 1);
    });

    document.querySelector(".legacy-timeline-navigation")
        .addEventListener("keydown", event => {
            if (
                event.key !== "ArrowLeft" &&
                event.key !== "ArrowRight"
            ) return;

            event.preventDefault();

            const direction = event.key === "ArrowRight"
                ? 1
                : -1;

            const rtl = language() === "ar" ? -1 : 1;

            selectMilestone(
                selectedMilestone + direction * rtl
            );

            yearButtons[selectedMilestone].focus();
        });

    function updateComparison() {
        const value = Number(comparisonRange.value);

        comparisonStage.style.setProperty(
            "--comparison",
            `${value}%`
        );

        comparisonRange.setAttribute(
            "aria-valuetext",
            translate(
                `${value}% heritage, ${100 - value}% future vision`,
                `${value}% التراث، ${100 - value}% الرؤية المستقبلية`
            )
        );
    }

    comparisonRange.addEventListener(
        "input",
        updateComparison
    );

    function updateLanguage() {
        const lang = language();

        document.querySelectorAll(
            ".legacy-page [data-en][data-ar]"
        ).forEach(element => {
            element.textContent = element.dataset[lang];
        });

        document.title = translate(
            "Our Living Legacy | Giza Zoo",
            "تراثنا الحي | حديقة حيوان الجيزة"
        );

        previousButton.setAttribute(
            "aria-label",
            translate(
                "Previous milestone",
                "المرحلة التاريخية السابقة"
            )
        );

        nextButton.setAttribute(
            "aria-label",
            translate(
                "Next milestone",
                "المرحلة التاريخية التالية"
            )
        );

        comparisonRange.setAttribute(
            "aria-label",
            translate(
                "Compare heritage and future vision",
                "قارن بين التراث والرؤية المستقبلية"
            )
        );

        renderMilestone();
        updateComparison();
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

        gsap.from(".legacy-hero-image", {
            scale: 1.12,
            duration: 1.8,
            ease: "power2.out"
        });

        gsap.from(
            [
                ".legacy-hero-intro",
                ".legacy-hero-heading .legacy-kicker",
                ".legacy-hero-heading h1",
                ".legacy-hero .legacy-button"
            ],
            {
                opacity: 0,
                y: 35,
                duration: 0.9,
                stagger: 0.15,
                ease: "power3.out",
                clearProps: "opacity,transform"
            }
        );

        gsap.to(".legacy-hero-image", {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
                trigger: ".legacy-hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        gsap.utils.toArray(".legacy-reveal")
            .forEach(element => {
                gsap.from(element, {
                    opacity: 0,
                    y: 45,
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

        gsap.from(".legacy-year", {
            x: 90,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".legacy-year",
                start: "top 90%",
                once: true
            }
        });

        gsap.to(".legacy-botanical-image img", {
            yPercent: -5,
            ease: "none",
            scrollTrigger: {
                trigger: ".legacy-botanical-image",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });

        gsap.from(".legacy-year-button", {
            opacity: 0,
            scale: 0.7,
            stagger: 0.12,
            duration: 0.5,
            ease: "back.out(1.4)",
            clearProps: "opacity,transform",
            scrollTrigger: {
                trigger: ".legacy-timeline-path",
                start: "top 85%",
                once: true
            }
        });
    }

    updateLanguage();
    initializeAnimations();

})();