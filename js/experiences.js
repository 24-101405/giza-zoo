(() => {
    "use strict";

    const animals = [
        {
            slug: "lion",
            en: "African Lion",
            ar: "الأسد الأفريقي",
            scientific: "Panthera leo",
            image: "image-18.webp",
            preview: "image-18.webp",
            description: {
                en: "A powerful social predator that lives in groups called prides across African grasslands.",
                ar: "مفترس اجتماعي قوي يعيش في مجموعات تسمى الزمر في المراعي الأفريقية."
            },
            kids: {
                en: "Lions live together in big families called prides.",
                ar: "تعيش الأسود معاً في عائلات كبيرة تسمى الزمر."
            },
            fact: {
                en: "A lion's roar can be heard several kilometers away.",
                ar: "يمكن سماع زئير الأسد على بعد عدة كيلومترات."
            },
            research: {
                en: "Lions are social felids whose populations are affected by habitat fragmentation, prey depletion and human-wildlife conflict.",
                ar: "الأسود من السنوريات الاجتماعية التي تتأثر بتجزئة الموائل وتناقص الفرائس والصراع مع البشر."
            }
        },
        {
            slug: "elephant",
            en: "Asian Elephant",
            ar: "الفيل الآسيوي",
            scientific: "Elephas maximus",
            image: "image-19.webp",
            preview: "image-19.webp",
            description: {
                en: "An intelligent giant that uses its remarkable trunk to explore, communicate and gather food.",
                ar: "عملاق ذكي يستخدم خرطومه المميز للاستكشاف والتواصل وجمع الطعام."
            },
            kids: {
                en: "Elephants use their trunks to pick up food and drink water.",
                ar: "تستخدم الفيلة خراطيمها لالتقاط الطعام وشرب الماء."
            },
            fact: {
                en: "An elephant's trunk contains tens of thousands of muscle units.",
                ar: "يحتوي خرطوم الفيل على عشرات الآلاف من الوحدات العضلية."
            },
            research: {
                en: "Asian elephants are ecosystem engineers that influence vegetation structure and seed dispersal.",
                ar: "تساهم الفيلة الآسيوية في تشكيل الغطاء النباتي ونشر البذور داخل النظم البيئية."
            }
        },
        {
            slug: "giraffe",
            en: "Giraffe",
            ar: "الزرافة",
            scientific: "Giraffa spp.",
            image: "image-20.webp",
            preview: "image-20.webp",
            description: {
                en: "The tallest living land animal, perfectly adapted to reaching leaves high in the trees.",
                ar: "أطول حيوان بري حي، يتميز بتكيفه للوصول إلى الأوراق المرتفعة في الأشجار."
            },
            kids: {
                en: "A giraffe's long neck helps it reach leaves that other animals cannot reach.",
                ar: "تساعد رقبة الزرافة الطويلة في الوصول إلى أوراق لا تستطيع الحيوانات الأخرى الوصول إليها."
            },
            fact: {
                en: "Giraffes have seven neck vertebrae, just like humans.",
                ar: "تمتلك الزرافة سبع فقرات في الرقبة مثل الإنسان."
            },
            research: {
                en: "Giraffes possess specialized cardiovascular adaptations that help regulate blood pressure across their considerable height.",
                ar: "تمتلك الزرافات تكيفات خاصة في الجهاز الدوري تساعدها على تنظيم ضغط الدم رغم طولها الكبير."
            }
        },
        {
            slug: "tiger",
            en: "Tiger",
            ar: "النمر",
            scientific: "Panthera tigris",
            image: "image-21.webp",
            preview: "image-21.webp",
            description: {
                en: "A solitary predator whose distinctive stripes provide camouflage within forests and grasslands.",
                ar: "مفترس يعيش منفرداً وتساعده خطوطه المميزة على التمويه في الغابات والمراعي."
            },
            kids: {
                en: "A tiger's stripes help it hide among trees and tall grass.",
                ar: "تساعد خطوط النمر على الاختباء بين الأشجار والأعشاب الطويلة."
            },
            fact: {
                en: "Every tiger has a unique stripe pattern.",
                ar: "لكل نمر نمط خطوط فريد."
            },
            research: {
                en: "Tigers are apex predators that require sufficient prey populations and connected habitat.",
                ar: "النمور مفترسات قمة تحتاج إلى فرائس كافية وموائل مترابطة."
            }
        },
        {
            slug: "zebra",
            en: "Zebra",
            ar: "الحمار الوحشي",
            scientific: "Equus quagga",
            image: "image-22.webp",
            preview: "image-22.webp",
            description: {
                en: "A social African herbivore recognized by its extraordinary black and white stripes.",
                ar: "حيوان أفريقي عاشب واجتماعي يتميز بخطوطه السوداء والبيضاء."
            },
            kids: {
                en: "Zebras live in groups and each zebra has its own stripe pattern.",
                ar: "تعيش الحمير الوحشية في مجموعات ولكل منها نمط خطوط خاص."
            },
            fact: {
                en: "Research suggests zebra stripes help reduce biting fly landings.",
                ar: "تشير الأبحاث إلى أن خطوط الحمار الوحشي تساعد على تقليل هبوط الذباب اللاسع عليه."
            },
            research: {
                en: "Plains zebras are grazing herbivores whose movements influence grassland vegetation and nutrient cycling.",
                ar: "تؤثر حركة الحمير الوحشية في الغطاء النباتي ودورة المغذيات في المراعي."
            }
        },
        {
    slug: "hyena",
    en: "Spotted Hyena",
    ar: "الضبع المرقط",
    scientific: "Crocuta crocuta",
    image: "hyena.webp",
    description: {
        en: "An intelligent African predator known for its powerful jaws, remarkable endurance and complex social behavior.",
        ar: "مفترس أفريقي ذكي يتميز بفكيه القويين وقدرته على التحمل وسلوكه الاجتماعي المعقد."
    },
    kids: {
        en: "Spotted hyenas live together in groups called clans and communicate using many different sounds.",
        ar: "تعيش الضباع المرقطة في مجموعات وتتواصل باستخدام أصوات متنوعة."
    },
    fact: {
        en: "Spotted hyenas are skilled hunters, not just scavengers.",
        ar: "الضباع المرقطة صيادة ماهرة وليست مجرد حيوانات تتغذى على الجيف."
    },
    research: {
        en: "Spotted hyenas live in complex matriarchal societies and contribute to ecosystem stability through predation and scavenging.",
        ar: "تعيش الضباع المرقطة في مجتمعات معقدة تقودها الإناث وتساهم في استقرار النظم البيئية من خلال الافتراس والتغذي على الجيف."
    }
},
{
    slug: "hippo",
    en: "Hippopotamus",
    ar: "فرس النهر",
    scientific: "Hippopotamus amphibius",
    image: "hippo.webp",
    description: {
        en: "A massive semi-aquatic mammal that spends much of its day in rivers and lakes before emerging to graze.",
        ar: "حيوان ثديي ضخم شبه مائي يقضي معظم نهاره في الأنهار والبحيرات قبل الخروج للرعي."
    },
    kids: {
        en: "Hippos spend much of the day in water to stay cool and usually come out at night to eat grass.",
        ar: "تقضي أفراس النهر معظم النهار في الماء لتبقى باردة وتخرج عادة في الليل لتأكل العشب."
    },
    fact: {
        en: "Hippos can close their nostrils and ears when submerged underwater.",
        ar: "تستطيع أفراس النهر إغلاق فتحات أنوفها وآذانها عند الغوص تحت الماء."
    },
    research: {
        en: "Hippopotamuses connect terrestrial and aquatic ecosystems by transferring organic matter and nutrients between grazing areas and freshwater habitats.",
        ar: "تربط أفراس النهر بين النظم البيئية البرية والمائية من خلال نقل المواد العضوية والمغذيات بين مناطق الرعي وموائل المياه العذبة."
    }
},
        {
            slug: "capybara",
            en: "Capybara",
            ar: "الكابيبارا",
            scientific: "Hydrochoerus hydrochaeris",
            image: "image-85.webp",
            preview: "image-85.webp",
            description: {
                en: "The world's largest living rodent, perfectly adapted to a semi-aquatic lifestyle.",
                ar: "أكبر القوارض الحية في العالم ويتميز بتكيفه مع الحياة شبه المائية."
            },
            kids: {
                en: "Capybaras love spending time in water and living with their friends.",
                ar: "تحب الكابيبارا قضاء الوقت في الماء والعيش في مجموعات."
            },
            fact: {
                en: "Capybaras have partially webbed feet that help them swim.",
                ar: "تمتلك الكابيبارا أقداماً مكففة جزئياً تساعدها على السباحة."
            },
            research: {
                en: "Capybaras are semi-aquatic herbivores associated with freshwater habitats across South America.",
                ar: "الكابيبارا حيوانات عاشبة شبه مائية ترتبط بموائل المياه العذبة في أمريكا الجنوبية."
            }
        },
        {
            slug: "flamingo",
            en: "Flamingo",
            ar: "الفلامنجو",
            scientific: "Phoenicopterus spp.",
            image: "image-86.webp",
            preview: "image-86.webp",
            description: {
                en: "An elegant wetland bird known for its long legs, curved bill and remarkable pink plumage.",
                ar: "طائر أنيق يعيش في الأراضي الرطبة ويتميز بسيقانه الطويلة ومنقاره المنحني وريشه الوردي."
            },
            kids: {
                en: "Flamingos get their pink color from pigments in their food.",
                ar: "يحصل الفلامنجو على لونه الوردي من الأصباغ الموجودة في طعامه."
            },
            fact: {
                en: "Flamingos use their specialized bills to filter food from water.",
                ar: "يستخدم الفلامنجو منقاره المتخصص لترشيح الطعام من الماء."
            },
            research: {
                en: "Flamingos are specialized filter feeders whose distribution depends on suitable wetland conditions and food availability.",
                ar: "الفلامنجو طيور متخصصة في التغذية بالترشيح ويعتمد انتشارها على ظروف الأراضي الرطبة وتوافر الغذاء."
            }
        },
        {
            slug: "vulture",
            en: "Egyptian Vulture",
            ar: "الرخمة المصرية",
            scientific: "Neophron percnopterus",
            image: "image-87.webp",
            preview: "image-87.webp",
            description: {
                en: "A distinctive scavenging bird that plays an important role in maintaining healthy ecosystems.",
                ar: "طائر قمام مميز يؤدي دوراً مهماً في الحفاظ على صحة النظم البيئية."
            },
            kids: {
                en: "Egyptian vultures help keep nature clean by eating animal remains.",
                ar: "تساعد الرخمة المصرية في الحفاظ على نظافة الطبيعة بتناول بقايا الحيوانات."
            },
            fact: {
                en: "Egyptian vultures have been observed using stones to break open eggs.",
                ar: "لوحظ استخدام الرخمة المصرية للحجارة لكسر البيض."
            },
            research: {
                en: "Egyptian vultures provide scavenging services and face threats including poisoning, electrocution and habitat degradation.",
                ar: "تؤدي الرخمة المصرية دوراً بيئياً في التخلص من الجيف وتواجه تهديدات التسمم والصعق الكهربائي وتدهور الموائل."
            }
        }
    ];

    const expeditions = [
        {
            id: "savannah",
            en: "SAVANNAH EXPEDITION.",
            ar: "رحلة السافانا.",
            image: "image-45.webp",
            target: "habitats.html#savannah",
            description: {
                en: "Discover the African grasslands and learn how lions, giraffes and zebras survive within this extraordinary ecosystem.",
                ar: "اكتشف المراعي الأفريقية وتعرف على كيفية بقاء الأسود والزرافات والحمير الوحشية في هذا النظام البيئي المذهل."
            }
        },
        {
            id: "amazonia",
            en: "AMAZONIA EXPEDITION.",
            ar: "رحلة الأمازون.",
            image: "image-54.webp",
            target: "habitats.html#amazonia",
            description: {
                en: "Explore tropical riverbanks and discover how rainforest wildlife adapts to a world shaped by water and dense vegetation.",
                ar: "استكشف ضفاف الأنهار الاستوائية واكتشف تكيف الحياة البرية مع المياه والنباتات الكثيفة."
            }
        },
        {
            id: "wild-egypt",
            en: "WILD EGYPT EXPEDITION.",
            ar: "رحلة براري مصر.",
            image: "image 61.jpg",
            target: "habitats.html#wild-egypt",
            description: {
                en: "Discover the rocky desert and learn how remarkable species survive within Egypt's arid landscapes.",
                ar: "اكتشف الصحراء الصخرية وتعرف على كيفية بقاء الأنواع المميزة في البيئات المصرية الجافة."
            }
        }, 
        {
            id: "wetlands",
            en: "WETLANDS EXPEDITION.",
            ar: "رحلة الأراضي الرطبة.",
            image: "image-58.webp",
            target: "habitats.html#wetlands",
            description: {
                en: "Visit the water's edge and encounter the hippopotamus and flamingo in a shared wetland habitat.",
                ar: "استكشف ضفاف المياه وشاهد فرس النهر والفلامنغو في موطن الأراضي الرطبة."
            }
        },
        {
            id: "asian-forest",
            en: "ASIAN FOREST EXPEDITION.",
            ar: "رحلة الغابات الآسيوية.",
            image: "image-66.webp",
            target: "vr.html?habitat=asian-forest",
            description: {
                en: "Explore a forest habitat with Asian elephants and tigers at their natural size.",
                ar: "استكشف موطناً للغابات يضم الفيلة الآسيوية والنمور بحجمها الطبيعي."
            }
        }
    ];

    const grid = document.querySelector("#xr-animal-grid");
    const previewStage = document.querySelector("#xr-preview-stage");
    const previewAnimal = document.querySelector("#xr-preview-animal");
    const previewName = document.querySelector("#xr-preview-name");
    const previewScientific = document.querySelector("#xr-preview-scientific");
    const previewDescription = document.querySelector("#xr-preview-description");
    const previewFact = document.querySelector("#xr-preview-fact");
    const previewIndex = document.querySelector("#xr-preview-index");
    const profileLink = document.querySelector("#xr-profile-link");

    const modeCards = [
        ...document.querySelectorAll(".xr-mode-card")
    ];

    const modeStatus = document.querySelector("#xr-mode-status");

    const dialog = document.querySelector("#xr-expedition-dialog");
    const dialogImage = document.querySelector("#xr-dialog-image");
    const dialogTitle = document.querySelector("#xr-dialog-title");
    const dialogDescription = document.querySelector("#xr-dialog-description");
    const dialogLink = document.querySelector("#xr-dialog-link");

    let selectedAnimal = 0;
    let selectedExpedition = 0;
    let mode = "explorer";

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

const modelProgress = document.querySelector(".xr-model-progress");
const modelProgressBar = document.querySelector("#xr-model-progress-bar");
const modelError = document.querySelector("#xr-model-error");

const motionButton = document.querySelector("#xr-model-toggle");
const motionIcon = document.querySelector("#xr-motion-icon");
const motionLabel = document.querySelector("#xr-motion-label");

let modelPaused = reducedMotion.matches;

let currentModel = "";
let initialOrbit = null;
let initialFieldOfView = null;

    try {
        const savedMode = localStorage.getItem("giza-exploration-mode");

        if (["kids", "explorer", "research"].includes(savedMode)) {
            mode = savedMode;
        }
    } catch {}

    function language() {
        return document.documentElement.lang === "ar"
            ? "ar"
            : "en";
    }

    function translate(en, ar) {
        return language() === "ar" ? ar : en;
    }

    function renderAnimals() {
        grid.innerHTML = animals.map((animal, index) => `
            <button
                class="xr-animal-card ${index === selectedAnimal ? "is-active" : ""}"
                data-animal="${index}"
                aria-pressed="${index === selectedAnimal}"
                type="button">

                <div class="xr-animal-card-image">

                    <img
                        src="assets/images/${animal.image}"
                        alt="${animal[language()]}"
                        loading="lazy">

                    <span class="xr-animal-card-number">
                        ${String(index + 1).padStart(2, "0")}
                    </span>

                </div>

                <h3>${animal[language()].toUpperCase()}</h3>

                <p>${animal.scientific}</p>

                <span class="xr-animal-card-action">
                    ${translate("Explore Animal", "استكشف الحيوان")}
                </span>

            </button>
        `).join("");
    }

function resetPreview() {
    if (!previewAnimal.loaded) return;

    previewAnimal.cameraTarget = "auto auto auto";

    previewAnimal.cameraOrbit =
        initialOrbit || "35deg 75deg auto";

    previewAnimal.fieldOfView =
        initialFieldOfView || "auto";

    previewAnimal.resetTurntableRotation();
    previewAnimal.jumpCameraToGoal();
}

function loadModel(animal) {
    const source = `assets/models/${animal.slug}.glb`;

    previewAnimal.alt = translate(
        `Interactive 3D model of ${animal.en}`,
        `نموذج ثلاثي الأبعاد لحيوان ${animal.ar}`
    );

    if (currentModel === source) return;

    currentModel = source;
    initialOrbit = null;
    initialFieldOfView = null;

    modelError.hidden = true;

    modelProgress.classList.remove("is-complete");
    modelProgressBar.style.width = "0%";

    previewAnimal.setAttribute("camera-orbit", "35deg 75deg auto");
    previewAnimal.setAttribute("camera-target", "auto auto auto");
    previewAnimal.setAttribute("field-of-view", "auto");
    previewAnimal.setAttribute("src", source);
}

function updateModelMotion() {
    previewAnimal.toggleAttribute(
        "auto-rotate",
        !modelPaused
    );

    motionButton.setAttribute(
        "aria-pressed",
        String(modelPaused)
    );

    motionButton.setAttribute(
        "aria-label",
        modelPaused
            ? translate("Resume motion", "استئناف الحركة")
            : translate("Pause motion", "إيقاف الحركة")
    );

    motionLabel.textContent = modelPaused
        ? translate("Play", "تشغيل")
        : translate("Pause", "إيقاف");

    motionIcon.innerHTML = modelPaused
        ? '<path d="M8 5L19 12L8 19Z"/>'
        : '<path d="M8 5H11V19H8ZM14 5H17V19H14Z"/>';

    if (!previewAnimal.loaded) return;

    if (modelPaused) {
        previewAnimal.pause();
    } else if (previewAnimal.availableAnimations.length) {
        previewAnimal.play();
    }
}

previewAnimal.addEventListener("progress", event => {
    const progress = event.detail.totalProgress;

    modelProgressBar.style.width = `${progress * 100}%`;

    modelProgress.classList.toggle(
        "is-complete",
        progress >= 1
    );
});

previewAnimal.addEventListener("load", () => {
    modelError.hidden = true;
    modelProgress.classList.add("is-complete");

    previewAnimal.jumpCameraToGoal();

    const orbit = previewAnimal.getCameraOrbit();

    initialOrbit =
        `${orbit.theta}rad ${orbit.phi}rad ${orbit.radius}m`;

    initialFieldOfView =
        `${previewAnimal.getFieldOfView()}deg`;

    updateModelMotion();
});

previewAnimal.addEventListener("error", () => {
    modelProgress.classList.add("is-complete");

    modelError.textContent = translate(
        "Unable to load this 3D model.",
        "تعذر تحميل النموذج ثلاثي الأبعاد."
    );

    modelError.hidden = false;
});

// reducedMotion.addEventListener("change", updateModelMotion);

reducedMotion.addEventListener("change", event => {
    modelPaused = event.matches;
    updateModelMotion();
});

motionButton.addEventListener("click", () => {
    modelPaused = !modelPaused;
    updateModelMotion();
});

updateModelMotion();

    function renderPreview() {
        const animal = animals[selectedAnimal];
        const lang = language();

        loadModel(animal);

        previewName.textContent =
            `${animal[lang].toUpperCase()}.`;

        previewScientific.textContent = animal.scientific;

        previewIndex.textContent =
            `${String(selectedAnimal + 1).padStart(2, "0")} / 10`;

        if (mode === "kids") {
            previewDescription.textContent = animal.kids[lang];
        } else if (mode === "research") {
            previewDescription.textContent = animal.research[lang];
        } else {
            previewDescription.textContent = animal.description[lang];
        }

        previewFact.textContent = animal.fact[lang];

        profileLink.href = `animal.html?id=${animal.slug}`;
        document.querySelector("#xr-ar-launch").href = `ar.html?id=${animal.slug}&from=experiences`;

        
        document.querySelectorAll(".xr-animal-card")
            .forEach((card, index) => {
                const active = index === selectedAnimal;

                card.classList.toggle("is-active", active);

                card.setAttribute(
                    "aria-pressed",
                    String(active)
                );
            });
    }

   function selectAnimal(index, scrollToPreview = false) {
    selectedAnimal =
        (index + animals.length) % animals.length;

    renderPreview();

    if (scrollToPreview) {
        document.querySelector("#ar-preview").scrollIntoView({
            behavior: reducedMotion.matches ? "auto" : "smooth"
        });
    }
}

grid.addEventListener("click", event => {
    const card = event.target.closest("[data-animal]");

    if (!card) return;

    selectAnimal(Number(card.dataset.animal), true);
});

document.querySelector("#xr-previous-animal")
    .addEventListener("click", () => {
        selectAnimal(selectedAnimal - 1);
    });

document.querySelector("#xr-next-animal")
    .addEventListener("click", () => {
        selectAnimal(selectedAnimal + 1);
    });



document.querySelector("#xr-reset")
    .addEventListener("click", resetPreview);

    function renderModes() {
        modeCards.forEach(card => {
            const active = card.dataset.mode === mode;

            card.classList.toggle("is-selected", active);

            card.setAttribute(
                "aria-pressed",
                String(active)
            );

            const label = card.querySelector(".xr-mode-select");

            label.textContent = active
                ? translate("Selected", "تم الاختيار")
                : translate("Select Mode", "اختر الوضع");
        });

        const messages = {
            kids: {
                en: "Little Explorers mode is active. Animal information is now simplified.",
                ar: "وضع المستكشفين الصغار نشط. تم تبسيط معلومات الحيوانات."
            },
            explorer: {
                en: "Wild Explorers mode is active. Discover wildlife and its remarkable adaptations.",
                ar: "وضع مستكشفي البرية نشط. اكتشف الحياة البرية وتكيفاتها المميزة."
            },
            research: {
                en: "Wildlife Researchers mode is active. Explore more detailed ecological information.",
                ar: "وضع باحثي الحياة البرية نشط. استكشف معلومات بيئية أكثر تفصيلاً."
            }
        };

        modeStatus.textContent = messages[mode][language()];
    }

    modeCards.forEach(card => {
        card.addEventListener("click", () => {
            mode = card.dataset.mode;

            try {
                localStorage.setItem(
                    "giza-exploration-mode",
                    mode
                );
            } catch {}

            renderModes();
            renderPreview();
        });
    });

    function renderExpedition() {
        const expedition = expeditions[selectedExpedition];
        const lang = language();

        dialogImage.src = `assets/images/${expedition.image}`;
        dialogImage.alt = expedition[lang];

        dialogTitle.textContent = expedition[lang];

        dialogDescription.textContent =
            expedition.description[lang];

        dialogLink.href = expedition.target;
        document.querySelector("#xr-vr-launch").href = `vr.html?habitat=${expedition.id}`;
    }

    document.querySelectorAll("[data-expedition]")
        .forEach(button => {
            button.addEventListener("click", () => {
                selectedExpedition =
                    Number(button.dataset.expedition);

                renderExpedition();
                dialog.showModal();
            });
        });

    document.querySelector("#xr-dialog-close")
        .addEventListener("click", () => {
            dialog.close();
        });

    dialog.addEventListener("click", event => {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    const accordionItems = [
        ...document.querySelectorAll(".xr-accordion details")
    ];

    accordionItems.forEach(item => {
        item.addEventListener("toggle", () => {
            if (!item.open) return;

            accordionItems.forEach(other => {
                if (other !== item && other.open) {
                    other.open = false;
                }
            });
        });
    });

    function updateLanguage() {
        renderAnimals();
        renderPreview();
        renderModes();
        updateModelMotion();

        if (dialog.open) {
            renderExpedition();
        }

      

        document.querySelector("#xr-dialog-close")
            .setAttribute(
                "aria-label",
                translate("Close", "إغلاق")
            );

            document.querySelector("#xr-previous-animal")
    .setAttribute(
        "aria-label",
        translate("Previous animal", "الحيوان السابق")
    );

document.querySelector("#xr-next-animal")
    .setAttribute(
        "aria-label",
        translate("Next animal", "الحيوان التالي")
    );

if (!modelError.hidden) {
    modelError.textContent = translate(
        "Unable to load this 3D model.",
        "تعذر تحميل النموذج ثلاثي الأبعاد."
    );
}
    }

    const languageObserver = new MutationObserver(updateLanguage);

    languageObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
    });

    updateLanguage();

    if (!window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    const motion = gsap.matchMedia();

    motion.add(
        "(prefers-reduced-motion: no-preference)",
        () => {

            const heroTimeline = gsap.timeline({
                defaults: {
                    ease: "power3.out"
                }
            });

            heroTimeline
                .from(".xr-hero-background", {
                    scale: 1.12,
                    duration: 2
                }, 0)

                .from(".xr-hero-content > .xr-kicker", {
                    y: 20,
                    opacity: 0,
                    duration: 0.7
                }, 0.1)

                .from(".xr-title-line > span", {
                    yPercent: 110,
                    duration: 1.1,
                    stagger: 0.18
                }, 0.2)

                .from(".xr-layer-left", {
                    xPercent: -70,
                    yPercent: 15,
                    rotation: -12,
                    opacity: 0,
                    duration: 1.3
                }, 0.45)

                .from(".xr-layer-center", {
                    yPercent: 60,
                    scale: 0.8,
                    opacity: 0,
                    duration: 1.3
                }, 0.6)

                .from(".xr-layer-right", {
                    xPercent: 70,
                    yPercent: 15,
                    rotation: 12,
                    opacity: 0,
                    duration: 1.3
                }, 0.75)

                .from(".xr-hero-bottom > *", {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15
                }, 1.2);

            gsap.to(".xr-layer-left img", {
                y: -10,
                duration: 3.2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 2
            });

            gsap.to(".xr-layer-center img", {
                y: -16,
                duration: 3.8,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 2.2
            });

            gsap.to(".xr-layer-right img", {
                y: -12,
                duration: 4.2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 2.4
            });

            gsap.to(".xr-hero-background", {
                yPercent: 10,
                ease: "none",
                scrollTrigger: {
                    trigger: ".xr-hero",
                    start: "top top",
                    end: "bottom top",
                    scrub: true
                }
            });

            gsap.to(".xr-layer-left", {
                yPercent: -18,
                ease: "none",
                scrollTrigger: {
                    trigger: ".xr-hero",
                    start: "top top",
                    end: "bottom top",
                    scrub: 1
                }
            });

            gsap.to(".xr-layer-center", {
                yPercent: -8,
                ease: "none",
                scrollTrigger: {
                    trigger: ".xr-hero",
                    start: "top top",
                    end: "bottom top",
                    scrub: 1
                }
            });

            gsap.to(".xr-layer-right", {
                yPercent: -25,
                ease: "none",
                scrollTrigger: {
                    trigger: ".xr-hero",
                    start: "top top",
                    end: "bottom top",
                    scrub: 1
                }
            });

            gsap.utils.toArray(".xr-section-heading")
                .forEach(heading => {
                    gsap.from(heading, {
                        y: 40,
                        opacity: 0,
                        duration: 0.9,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: heading,
                            start: "top 90%",
                            once: true
                        }
                    });
                });

            gsap.from(".xr-polaroid-ar", {
                x: -70,
                opacity: 0,
                duration: 1.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".xr-polaroids",
                    start: "top 85%",
                    once: true
                }
            });

            gsap.from(".xr-polaroid-vr", {
                x: 70,
                opacity: 0,
                duration: 1.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".xr-polaroids",
                    start: "top 85%",
                    once: true
                }
            });

            gsap.from(".xr-animal-grid", {
                y: 35,
                opacity: 0,
                duration: 0.9,
                scrollTrigger: {
                    trigger: ".xr-animal-grid",
                    start: "top 90%",
                    once: true
                }
            });

            gsap.from(".xr-preview-layout", {
                y: 45,
                opacity: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: ".xr-preview-layout",
                    start: "top 85%",
                    once: true
                }
            });

            gsap.from(".xr-vr-card", {
                y: 50,
                opacity: 0,
                stagger: 0.15,
                duration: 0.9,
                scrollTrigger: {
                    trigger: ".xr-vr-grid",
                    start: "top 85%",
                    once: true
                }
            });

            gsap.from(".xr-mode-card", {
                y: 40,
                opacity: 0,
                stagger: 0.15,
                duration: 0.8,
                scrollTrigger: {
                    trigger: ".xr-mode-grid",
                    start: "top 85%",
                    once: true
                }
            });

        }
    );

})();