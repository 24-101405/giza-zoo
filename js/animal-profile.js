
(() => {
    "use strict";

    const root = document.querySelector("#animal-profile");

    if (!root || root.dataset.initialized === "true") return;

    root.dataset.initialized = "true";

    const animals = [
        {
            id: "lion",
            en: "African Lion",
            ar: "الأسد الأفريقي",
            scientific: "Panthera leo",
            title: ["KING OF", "THE WILD."],
            titleAr: "ملك البرية.",
            heading: "BUILT TO RULE.",
            headingAr: "خُلق للسيادة.",
            habitatTitle: "MADE FOR THE GRASSLANDS.",
            habitatTitleAr: "موطنه السهول العشبية.",
            intro: "With its majestic mane, powerful build and unmistakable roar, the African lion is one of nature's most iconic predators.",
            introAr: "يتميز الأسد الأفريقي بلبدته المهيبة وبنيته القوية وزئيره المميز، وهو أحد أشهر الحيوانات المفترسة في الطبيعة.",
            habitat: "African lions inhabit savannahs, open woodlands and grasslands where they live and hunt in social groups called prides.",
            habitatAr: "تعيش الأسود الأفريقية في السافانا والغابات المفتوحة والمراعي ضمن مجموعات اجتماعية.",
            daily: "Lions spend much of their day resting, conserving energy for hunting and social activities.",
            dailyAr: "تقضي الأسود معظم يومها في الراحة لتوفير الطاقة للصيد والأنشطة الاجتماعية.",
            feeding: "Lions are carnivores that primarily hunt large mammals such as zebras and antelopes.",
            feedingAr: "الأسود حيوانات لاحمة تصطاد الثدييات الكبيرة مثل الحمر الوحشية والظباء.",
            story: "My roar carries across the grasslands. My pride is my family, and the savannah is my home. Protect my world, and you protect generations like me.",
            storyAr: "يتردد زئيري عبر السهول. مجموعتي هي عائلتي والسافانا هي موطني. بحماية عالمي تحمي الأجيال القادمة.",
            finalTitle: "LET THE ROAR LIVE ON.",
            finalTitleAr: "دع الزئير يستمر.",
            conservation: "Habitat loss and conflict with humans threaten wild lion populations. Protecting their natural habitats helps ensure their survival.",
            conservationAr: "يهدد فقدان الموائل والصراع مع البشر أعداد الأسود البرية. تساعد حماية موائلها الطبيعية في ضمان بقائها.",
            background: "image-5.webp",
            cutout: "image-124.webp",
            portrait: "image-125.webp",
            habitatImage: "image-126.webp",
            dailyImage: "image-127.webp",
            feedingImage: "image-128.webp",
            storyImage: "image-129.webp",
            habitatLink: "savannah"
        },
        {
            id: "elephant",
            en: "Asian Elephant",
            ar: "الفيل الآسيوي",
            scientific: "Elephas maximus",
            title: ["THE GENTLE", "GIANT."],
            titleAr: "العملاق اللطيف.",
            heading: "STRENGTH IN KINDNESS.",
            headingAr: "قوة في اللطف.",
            habitatTitle: "AT HOME IN THE FOREST.",
            habitatTitleAr: "موطنه الغابات.",
            intro: "Asian elephants combine remarkable strength with intelligence, memory and deep social connections.",
            introAr: "تجمع الفيلة الآسيوية بين القوة الهائلة والذكاء والذاكرة القوية والروابط الاجتماعية العميقة.",
            habitat: "Asian elephants inhabit forests and grasslands across parts of South and Southeast Asia.",
            habitatAr: "تعيش الفيلة الآسيوية في الغابات والمراعي في جنوب وجنوب شرق آسيا.",
            daily: "Elephants travel, forage, bathe and communicate with members of their herd.",
            dailyAr: "تتنقل الفيلة بحثاً عن الغذاء وتستحم وتتواصل مع أفراد القطيع.",
            feeding: "Their plant-based diet includes grasses, leaves, bark, roots and fruit.",
            feedingAr: "يتكون غذاؤها النباتي من الأعشاب والأوراق واللحاء والجذور والفواكه.",
            story: "My family travels beside me. Every forest path holds a memory, and every river brings new life.",
            storyAr: "تسير عائلتي بجانبي. يحمل كل طريق في الغابة ذكرى، ويمنحنا كل نهر حياة جديدة.",
            finalTitle: "PROTECT THE GENTLE GIANTS.",
            finalTitleAr: "احموا العمالقة اللطفاء.",
            conservation: "Protecting forests and wildlife corridors is essential for the survival of Asian elephants.",
            conservationAr: "حماية الغابات وممرات الحياة البرية ضرورية لبقاء الفيلة الآسيوية.",
            background: "image-5.webp",
            cutout: "image-130.webp",
            portrait: "image-125-1.webp",
            habitatImage: "image-126-1.webp",
            dailyImage: "image-127-1.webp",
            feedingImage: "image-128-1.webp",
            storyImage: "image-129-1.webp",
            habitatLink: ""
        },
        {
            id: "giraffe",
            en: "Giraffe",
            ar: "الزرافة",
            scientific: "Giraffa spp.",
            title: ["ABOVE", "IT ALL."],
            titleAr: "فوق الجميع.",
            heading: "BUILT TO REACH.",
            headingAr: "خُلقت لتصل للأعلى.",
            habitatTitle: "LIFE ABOVE THE SAVANNAH.",
            habitatTitleAr: "الحياة فوق السافانا.",
            intro: "The giraffe is the tallest living land animal, with an extraordinary neck and distinctive coat patterns.",
            introAr: "الزرافة أطول الحيوانات البرية الحية، وتتميز برقبتها الطويلة ونقوش جلدها الفريدة.",
            habitat: "Giraffes inhabit African savannahs and open woodlands rich in trees and shrubs.",
            habitatAr: "تعيش الزرافات في السافانا والغابات الأفريقية المفتوحة الغنية بالأشجار والشجيرات.",
            daily: "Giraffes spend much of their day browsing and moving between trees.",
            dailyAr: "تقضي الزرافات معظم يومها في تناول الأوراق والتنقل بين الأشجار.",
            feeding: "Their long tongues help them gather leaves from thorny trees such as acacias.",
            feedingAr: "تساعدها ألسنتها الطويلة على تناول أوراق الأشجار الشوكية مثل الأكاسيا.",
            story: "From above the trees, I watch the savannah unfold. Every branch is part of my world.",
            storyAr: "من فوق الأشجار أراقب السافانا الممتدة. كل غصن جزء من عالمي.",
            finalTitle: "KEEP THE WILD STANDING TALL.",
            finalTitleAr: "حافظوا على الحياة البرية.",
            conservation: "Habitat protection and sustainable land management help preserve wild giraffe populations.",
            conservationAr: "تساعد حماية الموائل والإدارة المستدامة للأراضي في الحفاظ على الزرافات البرية.",
            background: "image-5.webp",
            cutout: "image-131.webp",
            portrait: "image-125-2.webp",
            habitatImage: "image-126-2.webp",
            dailyImage: "image-127-2.webp",
            feedingImage: "image-128-2.webp",
            storyImage: "image-129-2.webp",
            habitatLink: "savannah"
        },
        {
            id: "tiger",
            en: "Tiger",
            ar: "النمر",
            scientific: "Panthera tigris",
            title: ["STRIPES", "OF POWER."],
            titleAr: "خطوط القوة.",
            heading: "BORN TO HUNT.",
            headingAr: "وُلد للصيد.",
            habitatTitle: "HIDDEN IN THE FOREST.",
            habitatTitleAr: "مختبئ في الغابات.",
            intro: "Powerful, solitary and remarkably agile, the tiger is instantly recognizable by its unique striped coat.",
            introAr: "يتميز النمر بقوته ورشاقته وحياته المنفردة وفرائه المخطط الفريد.",
            habitat: "Tigers inhabit diverse Asian environments, including forests, grasslands and mangrove swamps.",
            habitatAr: "تعيش النمور في بيئات آسيوية متنوعة تشمل الغابات والمراعي ومستنقعات المانجروف.",
            daily: "Tigers patrol their territories, rest and hunt using stealth and patience.",
            dailyAr: "تتفقد النمور مناطقها وتستريح وتصطاد باستخدام التخفي والصبر.",
            feeding: "Tigers primarily hunt deer, wild pigs and other medium to large mammals.",
            feedingAr: "تصطاد النمور الغزلان والخنازير البرية وغيرها من الثدييات.",
            story: "My stripes disappear among the shadows. The forest shelters me, and silence is my greatest strength.",
            storyAr: "تختفي خطوطي بين الظلال. تحميني الغابة والصمت هو أعظم نقاط قوتي.",
            finalTitle: "KEEP THE STRIPES ALIVE.",
            finalTitleAr: "حافظوا على النمور.",
            conservation: "Preventing poaching and protecting connected habitats are vital for tiger conservation.",
            conservationAr: "مكافحة الصيد غير المشروع وحماية الموائل المتصلة أمران أساسيان لحماية النمور.",
            background: "image-5.webp",
            cutout: "image-132.webp",
            portrait: "image-125-3.webp",
            habitatImage: "image-126-3.webp",
            dailyImage: "image-127-3.webp",
            feedingImage: "image-128-3.webp",
            storyImage: "image-129-3.webp",
            habitatLink: ""
        },
        {
            id: "zebra",
            en: "Zebra",
            ar: "الحمار الوحشي",
            scientific: "Equus quagga",
            title: ["WILD IN", "STRIPES."],
            titleAr: "خطوط برية.",
            heading: "ONE OF A KIND.",
            headingAr: "فريد من نوعه.",
            habitatTitle: "MADE FOR THE OPEN PLAINS.",
            habitatTitleAr: "موطنه السهول المفتوحة.",
            intro: "Every zebra carries a unique pattern of black and white stripes. These social grazers thrive in herds.",
            introAr: "يحمل كل حمار وحشي نمطاً فريداً من الخطوط السوداء والبيضاء ويعيش ضمن قطعان اجتماعية.",
            habitat: "Plains zebras inhabit African grasslands and savannahs.",
            habitatAr: "تعيش الحمر الوحشية في المراعي والسافانا الأفريقية.",
            daily: "Zebras graze, travel and remain alert to predators alongside their herd.",
            dailyAr: "ترعى الحمر الوحشية وتتنقل وتراقب الحيوانات المفترسة مع قطيعها.",
            feeding: "Grasses form the largest part of a zebra's diet.",
            feedingAr: "تشكل الأعشاب الجزء الأكبر من غذاء الحمار الوحشي.",
            story: "No two coats are alike, but together our herd moves as one across the plains.",
            storyAr: "لا يتشابه اثنان منا، لكن قطيعنا يتحرك معاً عبر السهول.",
            finalTitle: "LET THE HERDS RUN FREE.",
            finalTitleAr: "دعوا القطعان تنطلق بحرية.",
            conservation: "Protecting grasslands and migration routes supports healthy zebra populations.",
            conservationAr: "تساعد حماية المراعي ومسارات الهجرة في الحفاظ على أعداد الحمر الوحشية.",
            background: "image-5.webp",
            cutout: "image-133.webp",
            portrait: "image-125-4.webp",
            habitatImage: "image-126-4.webp",
            dailyImage: "image-127-4.webp",
            feedingImage: "image-128-4.webp",
            storyImage: "image-129-4.webp",
            habitatLink: "savannah"
        },
        {
            id: "hyena",
            en: "Spotted Hyena",
            ar: "الضبع المرقط",
            scientific: "Crocuta crocuta",
            title: ["BUILT TO", "SURVIVE."],
            titleAr: "خُلق للبقاء.",
            heading: "MORE THAN A MYTH.",
            headingAr: "أكثر من مجرد أسطورة.",
            habitatTitle: "LIFE ON THE SAVANNAH.",
            habitatTitleAr: "الحياة في السافانا.",
            intro: "Spotted hyenas are intelligent, powerful carnivores with complex social structures and remarkable communication skills.",
            introAr: "الضباع المرقطة حيوانات لاحمة ذكية وقوية تتميز بأنظمة اجتماعية معقدة وقدرات تواصل مميزة.",
            habitat: "Spotted hyenas inhabit savannahs, grasslands and open woodlands across sub-Saharan Africa.",
            habitatAr: "تعيش الضباع المرقطة في السافانا والمراعي والغابات المفتوحة في أفريقيا جنوب الصحراء.",
            daily: "Hyenas communicate through calls, patrol territories and cooperate within their clans.",
            dailyAr: "تتواصل الضباع بالأصوات وتتجول في مناطقها وتتعاون داخل مجموعاتها.",
            feeding: "Spotted hyenas are skilled hunters as well as opportunistic scavengers.",
            feedingAr: "الضباع المرقطة صيادة ماهرة وتتغذى أيضاً على الجيف.",
            story: "Look beyond the stories you have heard about me. My clan, my intelligence and my strength are what define me.",
            storyAr: "انظر أبعد من القصص التي سمعتها عني. مجموعتي وذكائي وقوتي هي ما يميزني.",
            finalTitle: "EVERY SPECIES MATTERS.",
            finalTitleAr: "لكل نوع أهميته.",
            conservation: "Hyenas play an important ecological role. Protecting their habitats helps maintain balanced ecosystems.",
            conservationAr: "تلعب الضباع دوراً بيئياً مهماً وتساعد حماية موائلها في الحفاظ على التوازن البيئي.",
            background: "image-5.webp",
            cutout: "hyena.webp",
            portrait: "hyena-portrait.webp",
            habitatImage: "hyena-habitat.webp",
            dailyImage: "hyena-behavior.webp",
            feedingImage: "hyena-feeding.webp",
            storyImage: "hyena-story.webp",
            habitatLink: "savannah"
        },
        {
            id: "hippo",
            en: "Hippopotamus",
            ar: "فرس النهر",
            scientific: "Hippopotamus amphibius",
            title: ["BENEATH", "THE SURFACE."],
            titleAr: "تحت سطح الماء.",
            heading: "POWER IN THE WATER.",
            headingAr: "قوة في الماء.",
            habitatTitle: "WHERE LAND MEETS WATER.",
            habitatTitleAr: "حيث تلتقي اليابسة بالماء.",
            intro: "The hippopotamus is a powerful semi-aquatic mammal perfectly adapted to life between rivers and grasslands.",
            introAr: "فرس النهر حيوان ثديي قوي شبه مائي يتكيف مع الحياة بين الأنهار والمراعي.",
            habitat: "Hippos inhabit freshwater rivers, lakes and wetlands across parts of Africa.",
            habitatAr: "تعيش أفراس النهر في الأنهار والبحيرات والأراضي الرطبة في أجزاء من أفريقيا.",
            daily: "Hippos spend much of the day submerged in water and emerge to graze, usually at night.",
            dailyAr: "تقضي أفراس النهر معظم النهار في الماء وتخرج للرعي غالباً في الليل.",
            feeding: "Despite their enormous size, hippos feed primarily on grasses.",
            feedingAr: "على الرغم من حجمها الضخم، تتغذى أفراس النهر أساساً على الأعشاب.",
            story: "The river keeps me cool, and the grasslands feed me. My world belongs to both land and water.",
            storyAr: "يمنحني النهر البرودة وتغذيني المراعي. ينتمي عالمي إلى اليابسة والماء معاً.",
            finalTitle: "KEEP THE RIVERS ALIVE.",
            finalTitleAr: "حافظوا على حياة الأنهار.",
            conservation: "Healthy rivers, wetlands and protected riverbanks are essential for hippo survival.",
            conservationAr: "الأنهار والأراضي الرطبة وضفاف الأنهار المحمية ضرورية لبقاء أفراس النهر.",
            background: "image-5.webp",
            cutout: "hippo.webp",
            portrait: "hippo-portrait.webp",
            habitatImage: "hippo-habitat.webp",
            dailyImage: "hippo-behavior.webp",
            feedingImage: "hippo-feeding.webp",
            storyImage: "hippo-story.webp",
            habitatLink: "wetlands"
        },
        {
            id: "capybara",
            en: "Capybara",
            ar: "الكابيبارا",
            scientific: "Hydrochoerus hydrochaeris",
            title: ["THE CALM OF", "THE WILD."],
            titleAr: "هدوء البرية.",
            heading: "BUILT FOR THE WATER.",
            headingAr: "خُلق للماء.",
            habitatTitle: "LIFE ALONG THE RIVER.",
            habitatTitleAr: "الحياة على ضفاف النهر.",
            intro: "The world's largest rodent is a highly social semi-aquatic mammal with remarkable swimming abilities.",
            introAr: "أكبر القوارض في العالم حيوان اجتماعي شبه مائي يتمتع بقدرات سباحة مميزة.",
            habitat: "Capybaras inhabit wetlands, riverbanks and tropical grasslands across South America.",
            habitatAr: "تعيش الكابيبارا في الأراضي الرطبة وضفاف الأنهار والمراعي الاستوائية في أمريكا الجنوبية.",
            daily: "Capybaras swim, graze and rest together in social groups.",
            dailyAr: "تسبح الكابيبارا وترعى وتستريح معاً في مجموعات اجتماعية.",
            feeding: "Their diet consists mainly of grasses and aquatic vegetation.",
            feedingAr: "يتكون غذاؤها أساساً من الأعشاب والنباتات المائية.",
            story: "Life moves gently beside the river. With my family nearby, every day feels like home.",
            storyAr: "تسير الحياة بهدوء بجانب النهر. ومع عائلتي أشعر بالأمان كل يوم.",
            finalTitle: "PROTECT THE WATERWAYS.",
            finalTitleAr: "احموا المجاري المائية.",
            conservation: "Protecting wetlands and freshwater habitats supports capybaras and countless other species.",
            conservationAr: "تدعم حماية الأراضي الرطبة والمياه العذبة الكابيبارا وأنواعاً أخرى لا حصر لها.",
            background: "image-5.webp",
            cutout: "image-136.webp",
            portrait: "image-125-7.webp",
            habitatImage: "image-126-7.webp",
            dailyImage: "image-127-7.webp",
            feedingImage: "image-128-7.webp",
            storyImage: "image-129-7.webp",
            habitatLink: "amazonia"
        },
        {
            id: "flamingo",
            en: "Flamingo",
            ar: "طائر النحام",
            scientific: "Phoenicopterus spp.",
            title: ["PRETTY", "IN PINK."],
            titleAr: "جمال باللون الوردي.",
            heading: "GRACE BY NATURE.",
            headingAr: "أناقة من الطبيعة.",
            habitatTitle: "MADE FOR THE WETLANDS.",
            habitatTitleAr: "موطنه الأراضي الرطبة.",
            intro: "Flamingos are elegant social birds recognized by their long legs, curved bills and pink plumage.",
            introAr: "طيور النحام طيور اجتماعية أنيقة تتميز بأرجلها الطويلة ومناقيرها المنحنية وريشها الوردي.",
            habitat: "Flamingos inhabit shallow lakes, lagoons, salt flats and coastal wetlands.",
            habitatAr: "تعيش طيور النحام في البحيرات الضحلة والبحيرات الساحلية والأراضي الرطبة.",
            daily: "Flamingos gather in large colonies, wade through shallow water and maintain their feathers.",
            dailyAr: "تتجمع طيور النحام في مستعمرات كبيرة وتسير في المياه الضحلة وتعتني بريشها.",
            feeding: "Flamingos filter algae and small aquatic organisms from the water using their specialized bills.",
            feedingAr: "ترشح طيور النحام الطحالب والكائنات المائية الصغيرة باستخدام مناقيرها المتخصصة.",
            story: "My colours come from the world around me. Every shallow lake is a place where life gathers.",
            storyAr: "تأتي ألواني من العالم المحيط بي. كل بحيرة ضحلة مكان تتجمع فيه الحياة.",
            finalTitle: "LET THE WETLANDS THRIVE.",
            finalTitleAr: "دعوا الأراضي الرطبة تزدهر.",
            conservation: "Preserving wetlands and water quality is important for flamingo breeding and feeding grounds.",
            conservationAr: "الحفاظ على الأراضي الرطبة وجودة المياه مهم لمناطق تكاثر وتغذية طيور النحام.",
            background: "image-5.webp",
            cutout: "image-137.webp",
            portrait: "image-125-8.webp",
            habitatImage: "image-126-8.webp",
            dailyImage: "image-127-8.webp",
            feedingImage: "image-128-8.webp",
            storyImage: "image-129-8.webp",
            habitatLink: "wetlands"
        },
        {
            id: "vulture",
            en: "Egyptian Vulture",
            ar: "الرخمة المصرية",
            scientific: "Neophron percnopterus",
            title: ["WINGS OF", "THE WILD."],
            titleAr: "أجنحة البرية.",
            heading: "NATURE'S CLEAN-UP CREW.",
            headingAr: "منظف الطبيعة.",
            habitatTitle: "ABOVE THE DESERT.",
            habitatTitleAr: "فوق الصحراء.",
            intro: "The Egyptian vulture is a distinctive scavenging bird with pale plumage, a yellow face and remarkable adaptability.",
            introAr: "الرخمة المصرية طائر قمام مميز بريشه الفاتح ووجهه الأصفر وقدرته على التكيف.",
            habitat: "Egyptian vultures inhabit open landscapes, rocky cliffs and arid environments.",
            habitatAr: "تعيش الرخمات المصرية في المناطق المفتوحة والمنحدرات الصخرية والبيئات الجافة.",
            daily: "Egyptian vultures soar across open landscapes searching for food and suitable resting places.",
            dailyAr: "تحلق الرخمات المصرية فوق المناطق المفتوحة بحثاً عن الغذاء وأماكن الراحة.",
            feeding: "They feed on carrion and other available food, contributing to nutrient recycling.",
            feedingAr: "تتغذى على الجيف وغيرها من الأغذية المتاحة وتساهم في إعادة تدوير العناصر الغذائية.",
            story: "From high above the desert, I see a world where nothing goes to waste. My role keeps nature in balance.",
            storyAr: "من أعالي الصحراء أرى عالماً لا يضيع فيه شيء. يساعد دوري في الحفاظ على توازن الطبيعة.",
            finalTitle: "KEEP THE SKIES WILD.",
            finalTitleAr: "حافظوا على الحياة في السماء.",
            conservation: "Reducing poisoning, protecting nesting sites and improving power-line safety support Egyptian vulture conservation.",
            conservationAr: "يساعد الحد من التسمم وحماية مواقع التعشيش وتحسين سلامة خطوط الكهرباء في حماية الرخمة المصرية.",
            background: "image-5.webp",
            cutout: "image-138.webp",
            portrait: "image-125-9.webp",
            habitatImage: "image-126-9.webp",
            dailyImage: "image-127-9.webp",
            feedingImage: "image-128-9.webp",
            storyImage: "image-129-9.webp",
            habitatLink: "wild-egypt"
        }
    ];

    const params = new URLSearchParams(window.location.search);

    const animal = animals.find(item =>
        item.id === params.get("id")
    ) || animals[0];

    const index = animals.indexOf(animal);

    const nextAnimal = animals[
        (index + 1) % animals.length
    ];

    const previousAnimal = animals[
        (index - 1 + animals.length) % animals.length
    ];

    let language = document.documentElement.lang === "ar"
        ? "ar"
        : "en";

    let modelLoaded = false;
    let modelFailed = false;
    let arUnavailable = false;
    let rotating = true;

    const t = (en, ar) => language === "ar" ? ar : en;

    const escape = value => String(value ?? "").replace(
        /[&<>"']/g,
        char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]
    );

    const arrow = `
        <svg viewBox="0 0 24 24"
             width="22"
             height="22"
             fill="none"
             aria-hidden="true">
            <path d="M6 18L18 6M6 6H18V18"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>
        </svg>
    `;

    const picture = (
        filename,
        alt,
        className = "",
        priority = false
    ) => `
        <img
            src="assets/images/${filename}"
            alt="${escape(alt)}"
            class="${className}"
            ${priority
                ? 'fetchpriority="high"'
                : 'loading="lazy" decoding="async"'}
        >
    `;

    function render() {
        root.innerHTML = `
            <section class="animal-hero">

                ${picture(
                    animal.background,
                    "",
                    "animal-hero-bg",
                    true
                )}

                <div class="animal-hero-shade"></div>

                ${picture(
                    animal.cutout,
                    animal.en,
                    "animal-hero-cutout",
                    true
                )}

                <div class="animal-hero-inner">

                    <p class="animal-hero-topline"
                       id="hero-topline">
                    </p>

                    <h1 id="hero-title"></h1>

                    <div class="animal-hero-bottom">

                        <div class="animal-hero-identity">
                            <h2 id="hero-name"></h2>
                            <p>${escape(animal.scientific)}</p>
                        </div>

                        <a href="#meet-me"
                           class="animal-hero-ar">

                            <span id="hero-ar-label"></span>

                            ${arrow}

                        </a>

                    </div>

                </div>

                <span class="animal-hero-index">
                    ${String(index + 1).padStart(2, "0")}
                    /
                    ${String(animals.length).padStart(2, "0")}
                </span>

            </section>

            <section class="profile-section profile-intro"
                     id="animal-intro">

                <div class="profile-wrap profile-intro-grid">

                    <figure class="profile-intro-polaroid">

                        ${picture(
                            animal.portrait,
                            animal.en + " portrait"
                        )}

                        <figcaption id="portrait-caption">
                        </figcaption>

                    </figure>

                    <div class="profile-intro-content">

                        <p class="profile-kicker"
                           id="intro-kicker"></p>

                        <h2 class="profile-display"
                            id="intro-title"></h2>

                        <p class="profile-copy"
                           id="intro-copy"></p>

                    </div>

                </div>

            </section>

            <section class="profile-section profile-habitat">

                <div class="profile-wrap">

                    <div class="profile-habitat-heading">

                        <p class="profile-kicker"
                           id="habitat-kicker"></p>

                        <h2 class="profile-display"
                            id="habitat-title"></h2>

                    </div>

                    <div class="profile-habitat-image">

                        ${picture(
                            animal.habitatImage,
                            animal.en + " natural habitat"
                        )}

                    </div>

                    <p class="profile-habitat-description"
                       id="habitat-copy"></p>

                    <div class="profile-explore">

                        <a href="habitats.html${animal.habitatLink
                            ? "#" + animal.habitatLink
                            : ""}">

                            <span id="habitat-link-label"></span>

                            ${arrow}

                        </a>

                    </div>

                </div>

            </section>

            <section class="profile-section profile-routine">

                <div class="profile-wrap profile-gallery">

                    <article class="profile-gallery-card">

                        <figure>

                            ${picture(
                                animal.dailyImage,
                                animal.en + " daily routine"
                            )}

                        </figure>

                        <h3 id="daily-title"></h3>

                        <p id="daily-copy"></p>

                    </article>

                    <article class="profile-gallery-card">

                        <figure>

                            ${picture(
                                animal.feedingImage,
                                animal.en + " feeding"
                            )}

                        </figure>

                        <h3 id="feeding-title"></h3>

                        <p id="feeding-copy"></p>

                    </article>

                </div>

            </section>

            <section class="profile-section profile-voice">

                <div class="profile-wrap profile-voice-grid">

                    <div class="profile-voice-content">

                        <p class="profile-kicker"
                           id="story-kicker"></p>

                        <h2 class="profile-display"
                            id="story-title"></h2>

                        <blockquote id="story-copy">
                        </blockquote>

                        <p class="profile-signature"
                           id="story-signature"></p>

                    </div>

                    <div class="profile-voice-image">

                        <span class="profile-tape"></span>

                        ${picture(
                            animal.storyImage,
                            animal.en + " close-up"
                        )}

                    </div>

                </div>

            </section>

            <section class="profile-section profile-model-section"
                     id="meet-me">

                <div class="profile-wrap">

                    <div class="profile-model-panel">

                        <div class="profile-model-heading">

                            <p class="profile-kicker"
                               id="model-kicker"></p>

                            <h2 class="profile-display"
                                id="model-title"></h2>

                        </div>

                        <div class="profile-model-layout">

                            <div class="profile-model-side"
                                 id="model-side-label"></div>

                            <div class="profile-model-frame">

                                <div class="profile-model-inner">

                                    <span
                                        class="profile-model-label"
                                        id="model-label">
                                    </span>

                                    <model-viewer
                                        id="animal-model"
                                        src="assets/models/${animal.id}.glb"
                                        alt="${escape(animal.en)} 3D model"
                                        camera-controls
                                        disable-zoom
                                        disable-pan
                                        auto-rotate
                                        auto-rotate-delay="0"
                                        rotation-per-second="12deg"
                                        interaction-prompt="none"
                                        shadow-intensity="1"
                                        exposure="1"
                                        environment-image="neutral"
                                        camera-orbit="0deg 75deg 105%"
                                        field-of-view="28deg"
                                        min-field-of-view="28deg"
                                        max-field-of-view="28deg"
                                        loading="lazy"
                                        reveal="auto"
                                        touch-action="pan-y">
                                    </model-viewer>

                                </div>

                                <div class="profile-model-controls">

                                    <button
                                        class="profile-model-button"
                                        id="model-pause"
                                        type="button">
                                    </button>

                                    <button
                                        class="profile-model-button secondary"
                                        id="model-reset"
                                        type="button">
                                    </button>

                                    <button
                                        class="profile-model-button secondary"
                                        id="model-ar"
                                        type="button">
                                    </button>

                                </div>

                            </div>

                        </div>

                        <p class="profile-model-status"
                           id="model-status"
                           role="status"></p>

                        <p class="profile-model-instructions"
                           id="model-instructions"></p>

                    </div>

                </div>

            </section>

            <section class="profile-section profile-conservation">

                <div class="profile-wrap">

                    <p class="profile-kicker"
                       id="conservation-kicker"></p>

                    <h2 id="conservation-title"></h2>

                    <p id="conservation-copy"></p>

                    <a href="conservation.html"
                       class="profile-final-link">

                        <span id="conservation-link-label"></span>

                        ${arrow}

                    </a>

                </div>

            </section>

            <nav class="profile-next">

                <a href="animal.html?id=${previousAnimal.id}"
                   id="previous-animal"></a>

                <a href="animal.html?id=${nextAnimal.id}"
                   id="next-animal"></a>

            </nav>
        `;
    }

    function setText(id, value) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    }

    function updateModelLabels() {
        setText(
            "model-pause",
            rotating
                ? t("PAUSE ROTATION", "إيقاف الدوران")
                : t("RESUME ROTATION", "استئناف الدوران")
        );

        setText(
            "model-reset",
            t("RESET VIEW", "إعادة العرض")
        );

        setText(
            "model-ar",
            t("VIEW IN AR", "عرض بالواقع المعزز")
        );

        if (arUnavailable) {
            setText(
                "model-status",
                t(
                    "CAMERA-BASED AR COMING IN PHASE 3",
                    "الواقع المعزز قريباً"
                )
            );
        } else if (modelFailed) {
            setText(
                "model-status",
                t(
                    "UNABLE TO LOAD 3D MODEL",
                    "تعذر تحميل النموذج"
                )
            );
        } else if (modelLoaded) {
            setText(
                "model-status",
                t("3D MODEL READY", "النموذج جاهز")
            );
        } else {
            setText(
                "model-status",
                t("LOADING 3D MODEL", "جارٍ تحميل النموذج")
            );
        }
    }

    function updateLanguage() {
        const name = t(animal.en, animal.ar);

        document.title = `${name} | Giza Zoo`;

        setText(
            "hero-topline",
            t(
                "GIZA ZOO / WILDLIFE COLLECTION",
                "حديقة الجيزة / مجموعة الحياة البرية"
            )
        );

        const title = document.getElementById("hero-title");

        title.innerHTML = language === "ar"
            ? escape(animal.titleAr)
            : animal.title.map(escape).join("<br>");

        setText("hero-name", name);

        setText(
            "hero-ar-label",
            t("View in AR", "عرض بالواقع المعزز")
        );

        setText(
            "portrait-caption",
            `${name} / ${animal.scientific}`
        );

        setText(
            "intro-kicker",
            t("01 / GET TO KNOW ME", "01 / تعرف عليّ")
        );

        setText(
            "intro-title",
            t(animal.heading, animal.headingAr)
        );

        setText(
            "intro-copy",
            t(animal.intro, animal.introAr)
        );

        setText(
            "habitat-kicker",
            t("02 / NATURAL HABITAT", "02 / الموطن الطبيعي")
        );

        setText(
            "habitat-title",
            t(animal.habitatTitle, animal.habitatTitleAr)
        );

        setText(
            "habitat-copy",
            t(animal.habitat, animal.habitatAr)
        );

        setText(
            "habitat-link-label",
            t("Explore the Habitat", "اكتشف الموطن")
        );

        setText(
            "daily-title",
            t("DAILY ROUTINE.", "الحياة اليومية.")
        );

        setText(
            "daily-copy",
            t(animal.daily, animal.dailyAr)
        );

        setText(
            "feeding-title",
            t("FEEDING TIME.", "وقت الطعام.")
        );

        setText(
            "feeding-copy",
            t(animal.feeding, animal.feedingAr)
        );

        setText(
            "story-kicker",
            t("03 / A PERSONAL STORY", "03 / حكاية من البرية")
        );

        setText(
            "story-title",
            t("IF I COULD SPEAK.", "لو استطعت الكلام.")
        );

        setText(
            "story-copy",
            t(animal.story, animal.storyAr)
        );

        setText(
            "story-signature",
            `— ${name}`
        );

        setText(
            "model-kicker",
            t(
                "04 / INTERACTIVE EXPERIENCE",
                "04 / تجربة تفاعلية"
            )
        );

        setText(
            "model-title",
            t(
                "MEET ME IN YOUR WORLD.",
                "قابلني في عالمك."
            )
        );

        setText(
            "model-side-label",
            t(
                "WILDLIFE / IN 3D",
                "الحياة البرية / ثلاثية الأبعاد"
            )
        );

        setText(
            "model-label",
            t(
                "INTERACTIVE 3D VIEWER",
                "عارض ثلاثي الأبعاد"
            )
        );

        setText(
            "model-instructions",
            t(
                "DRAG TO ROTATE / ZOOM DISABLED",
                "اسحب للتدوير / التكبير معطل"
            )
        );

        setText(
            "conservation-kicker",
            t(
                "05 / WILDLIFE CONSERVATION",
                "05 / حماية الحياة البرية"
            )
        );

        setText(
            "conservation-title",
            t(animal.finalTitle, animal.finalTitleAr)
        );

        setText(
            "conservation-copy",
            t(animal.conservation, animal.conservationAr)
        );

        setText(
            "conservation-link-label",
            t(
                "DISCOVER CONSERVATION",
                "اكتشف جهود حماية الطبيعة"
            )
        );

        setText(
            "previous-animal",
            t(
                `← PREVIOUS ANIMAL: ${previousAnimal.en}`,
                `الحيوان السابق: ${previousAnimal.ar}`
            )
        );

        setText(
            "next-animal",
            t(
                `NEXT ANIMAL: ${nextAnimal.en} →`,
                `الحيوان التالي: ${nextAnimal.ar}`
            )
        );

        updateModelLabels();
    }

    function bindModel() {
        const viewer = document.getElementById("animal-model");
        const pause = document.getElementById("model-pause");
        const reset = document.getElementById("model-reset");
        const ar = document.getElementById("model-ar");

        if (!viewer) return;

        viewer.addEventListener("load", () => {
            modelLoaded = true;
            modelFailed = false;
            updateModelLabels();
        });

        viewer.addEventListener("error", () => {
            modelFailed = true;
            modelLoaded = false;
            updateModelLabels();
        });

        pause.addEventListener("click", () => {
            rotating = !rotating;

            viewer.toggleAttribute(
                "auto-rotate",
                rotating
            );

            if (viewer.availableAnimations?.length) {
                if (rotating) {
                    viewer.play();
                } else {
                    viewer.pause();
                }
            }

            updateModelLabels();
        });

        reset.addEventListener("click", () => {
            if (!modelLoaded) return;

            viewer.cameraOrbit = "0deg 75deg 105%";
            viewer.fieldOfView = "28deg";
            viewer.cameraTarget = "auto auto auto";

            if (
                typeof viewer.resetTurntableRotation
                === "function"
            ) {
                viewer.resetTurntableRotation();
            }

            if (
                typeof viewer.jumpCameraToGoal
                === "function"
            ) {
                viewer.jumpCameraToGoal();
            }
        });

        ar.addEventListener("click", () => {
            arUnavailable = true;
            updateModelLabels();
        });

        customElements.whenDefined("model-viewer").then(() => {
            if (viewer.loaded) {
                modelLoaded = true;
                updateModelLabels();
            }
        });

        setTimeout(() => {
            if (!customElements.get("model-viewer")) {
                modelFailed = true;
                updateModelLabels();
            }
        }, 15000);
    }

    function bindAnimations() {
        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) return;

        if (!window.gsap) return;

        const hero = root.querySelector(".animal-hero");

        gsap.from(
            hero.querySelectorAll(
                ".animal-hero-topline, h1, .animal-hero-bottom"
            ),
            {
                y: 24,
                opacity: 0,
                duration: .8,
                stagger: .12,
                ease: "power2.out",
                clearProps: "transform,opacity"
            }
        );

        if (!window.ScrollTrigger) return;

        gsap.registerPlugin(ScrollTrigger);

        root.querySelectorAll(
            ".profile-intro-content, " +
            ".profile-intro-polaroid, " +
            ".profile-habitat-heading, " +
            ".profile-habitat-image, " +
            ".profile-gallery-card, " +
            ".profile-voice-content, " +
            ".profile-voice-image, " +
            ".profile-conservation .profile-wrap"
        ).forEach(element => {
            gsap.from(element, {
                y: 30,
                opacity: 0,
                duration: .8,
                ease: "power2.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                    trigger: element,
                    start: "top 92%",
                    once: true
                }
            });
        });
    }

    try {
        render();
        updateLanguage();
        bindModel();

        document.addEventListener(
            "languagechange",
            event => {
                const nextLanguage =
                    event.detail?.language === "ar"
                        ? "ar"
                        : "en";

                if (nextLanguage === language) return;

                language = nextLanguage;

                updateLanguage();
            }
        );

    } catch (error) {
        console.error(
            "Animal profile initialization failed:",
            error
        );

        root.innerHTML = `
            <div class="profile-loading">
                <p>
                    Unable to initialize the animal profile.
                    Please refresh the page.
                </p>
            </div>
        `;

        return;
    }

    try {
        bindAnimations();
    } catch (error) {
        console.warn(
            "Animal profile animations unavailable:",
            error
        );
    }

})();
