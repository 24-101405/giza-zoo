
(() => {
    "use strict";

    const prices = {
        adult: 150,
        child: 75,
        family: 400,
        guided: 100,
        kids: 60,
        xr: 80
    };

    const state = {
        adult: 0,
        child: 0,
        family: 0,
        addons: {
            guided: false,
            kids: false,
            xr: false
        },
        step: 0,
        reference: null
    };

    const translations = {
        en: {
            adult: "Adult",
            child: "Child",
            family: "Family pass",
            guided: "Guided discovery",
            kids: "Young explorers activities",
            xr: "XR wildlife experience",
            none: "No extra experiences selected.",
            add: "ADD TO MY VISIT",
            remove: "REMOVE",
            dateMissing: "Please choose a visit date.",
            dateInvalid: "Please select today or a future date.",
            ticketsMissing: "Please select at least one ticket.",
            nameMissing: "Please enter your full name.",
            emailInvalid: "Please enter a valid email address.",
            phoneInvalid: "Please enter a valid phone number.",
            termsMissing: "Please acknowledge the booking request conditions.",
            bookingDate: "Not selected",
            success: "Your booking request details are ready.",
            total: "Total",
            requestTitle: "Giza Zoo Booking Request",
            requestSubtitle: "VISIT DETAILS SUMMARY",
            notConfirmed: "THIS IS A BOOKING REQUEST, NOT A CONFIRMED ADMISSION TICKET.",
            requestStatus: "Request prepared",
            print: "PRINT BOOKING SUMMARY"
        },
        ar: {
            adult: "بالغ",
            child: "طفل",
            family: "تذكرة عائلية",
            guided: "جولة استكشافية",
            kids: "أنشطة المستكشفين الصغار",
            xr: "تجربة الحياة البرية بالواقع الممتد",
            none: "لم يتم اختيار تجارب إضافية.",
            add: "أضف إلى زيارتي",
            remove: "إزالة",
            dateMissing: "يرجى اختيار تاريخ الزيارة.",
            dateInvalid: "يرجى اختيار اليوم أو تاريخ مستقبلي.",
            ticketsMissing: "يرجى اختيار تذكرة واحدة على الأقل.",
            nameMissing: "يرجى إدخال الاسم الكامل.",
            emailInvalid: "يرجى إدخال بريد إلكتروني صحيح.",
            phoneInvalid: "يرجى إدخال رقم هاتف صحيح.",
            termsMissing: "يرجى الموافقة على شروط طلب الحجز.",
            bookingDate: "لم يتم الاختيار",
            success: "بيانات طلب الحجز جاهزة.",
            total: "الإجمالي",
            requestTitle: "طلب حجز حديقة حيوان الجيزة",
            requestSubtitle: "ملخص تفاصيل الزيارة",
            notConfirmed: "هذا طلب حجز وليس تذكرة دخول مؤكدة.",
            requestStatus: "تم تجهيز الطلب",
            print: "طباعة ملخص الحجز"
        }
    };

    const form = document.querySelector("#booking-form-element");
    const mainSection = document.querySelector(".booking-main");
    const dateInput = document.querySelector("#visit-date");
    const timeInput = document.querySelector("#visit-time");
    const confirmation = document.querySelector("#booking-confirmation");
    const review = document.querySelector("#booking-review");

    const ticketError = document.querySelector("#booking-ticket-error");
    const detailsError = document.querySelector("#booking-details-error");

    const summary = {
        date: document.querySelector("#summary-date"),
        time: document.querySelector("#summary-time"),
        visitors: document.querySelector("#summary-visitors"),
        extras: document.querySelector("#summary-extras"),
        total: document.querySelector("#summary-total"),
        addonList: document.querySelector("#booking-addon-summary")
    };

    if (!form || !dateInput || !confirmation) return;

    const today = new Date();

    const localDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    dateInput.min = localDate;

    function language() {
        return document.documentElement.lang === "ar" ? "ar" : "en";
    }

    function t(key) {
        return translations[language()][key];
    }

    function money(value) {
        return new Intl.NumberFormat(
            language() === "ar" ? "ar-EG" : "en-US"
        ).format(value) + " EGP";
    }

    function formatDate(value) {
        if (!value) return t("bookingDate");

        return new Intl.DateTimeFormat(
            language() === "ar" ? "ar-EG" : "en-GB",
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        ).format(new Date(`${value}T12:00:00`));
    }

    function ticketCount() {
        return state.adult + state.child + state.family * 4;
    }

    function ticketTotal() {
        return (
            state.adult * prices.adult +
            state.child * prices.child +
            state.family * prices.family
        );
    }

    function addonTotal() {
        return Object.entries(state.addons).reduce(
            (total, [key, selected]) =>
                total + (selected ? prices[key] : 0),
            0
        );
    }

    function totalPrice() {
        return ticketTotal() + addonTotal();
    }

    function selectedAddonNames() {
        return Object.keys(state.addons).filter(
            key => state.addons[key]
        );
    }

    function selectedAddonCount() {
        return selectedAddonNames().length;
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    }

    function formatTime() {
        const [hour, minute] = timeInput.value.split(":").map(Number);
        const suffix = hour >= 12 ? "PM" : "AM";
        const displayHour = hour % 12 || 12;

        return `${String(displayHour).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${suffix}`;
    }

    function updateQuantities() {
        ["adult", "child", "family"].forEach(key => {
            const output = document.querySelector(`#${key}-quantity`);
            if (output) output.textContent = state[key];
        });

        updateSummary();
    }

    function updateAddonSummary() {
        const selected = selectedAddonNames();

        if (!selected.length) {
            summary.addonList.innerHTML = `<p>${t("none")}</p>`;
            return;
        }

        summary.addonList.innerHTML = selected.map(key => `
            <div class="booking-addon-line">
                <span>${t(key)}</span>
                <strong>${money(prices[key])}</strong>
            </div>
        `).join("");
    }

    function updateAddons() {
        document.querySelectorAll("[data-addon]").forEach(button => {
            const selected = state.addons[button.dataset.addon];

            button.classList.toggle("selected", selected);
            button.setAttribute("aria-pressed", String(selected));

            const label = button.querySelector("span:first-child");
            const indicator = button.querySelector("span:last-child");

            if (label) label.textContent = selected ? t("remove") : t("add");
            if (indicator) indicator.textContent = selected ? "−" : "+";
        });

        updateSummary();
    }

    function updateSummary() {
        summary.date.textContent = formatDate(dateInput.value);
        summary.time.textContent = formatTime();
        summary.visitors.textContent = ticketCount();
        summary.extras.textContent = selectedAddonCount();
        summary.total.textContent = money(totalPrice());

        updateAddonSummary();
    }

    function clearErrors() {
        ticketError.textContent = "";
        detailsError.textContent = "";
    }

    function showStep(nextStep) {
        state.step = nextStep;

        document.querySelectorAll(".booking-step").forEach(step => {
            step.classList.toggle(
                "active",
                Number(step.dataset.step) === nextStep
            );
        });

        document.querySelectorAll(".booking-progress-step").forEach(step => {
            const index = Number(step.dataset.progress);

            step.classList.toggle("active", index === nextStep);
            step.classList.toggle("completed", index < nextStep);
        });

        document.querySelector("#booking-form").scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
            block: "start"
        });
    }

    function validateTickets() {
        clearErrors();

        if (!dateInput.value) {
            ticketError.textContent = t("dateMissing");
            dateInput.focus();
            return false;
        }

        if (dateInput.value < localDate) {
            ticketError.textContent = t("dateInvalid");
            dateInput.focus();
            return false;
        }

        if (!ticketCount()) {
            ticketError.textContent = t("ticketsMissing");
            document.querySelector("[data-quantity='adult'][data-change='1']").focus();
            return false;
        }

        return true;
    }

    function validateDetails() {
        clearErrors();

        const name = document.querySelector("#visitor-name");
        const email = document.querySelector("#visitor-email");
        const phone = document.querySelector("#visitor-phone");
        const terms = document.querySelector("#booking-terms");

        if (!name.value.trim()) {
            detailsError.textContent = t("nameMissing");
            name.focus();
            return false;
        }

        if (!email.value.trim() || !email.validity.valid) {
            detailsError.textContent = t("emailInvalid");
            email.focus();
            return false;
        }

        const digits = phone.value.replace(/\D/g, "");

        if (digits.length < 8 || digits.length > 15) {
            detailsError.textContent = t("phoneInvalid");
            phone.focus();
            return false;
        }

        if (!terms.checked) {
            detailsError.textContent = t("termsMissing");
            terms.focus();
            return false;
        }

        return true;
    }

    function visitorDetails() {
        return {
            name: document.querySelector("#visitor-name").value.trim(),
            email: document.querySelector("#visitor-email").value.trim(),
            phone: document.querySelector("#visitor-phone").value.trim(),
            notes: document.querySelector("#visitor-notes").value.trim()
        };
    }

    function reviewLine(label, value) {
        return `
            <div class="booking-review-line">
                <span>${label}</span>
                <strong>${value}</strong>
            </div>
        `;
    }

    function renderReview() {
        const details = visitorDetails();

        const ticketLines = ["adult", "child", "family"]
            .filter(key => state[key] > 0)
            .map(key => reviewLine(
                `${t(key)} × ${state[key]}`,
                money(state[key] * prices[key])
            ))
            .join("");

        const addonLines = selectedAddonNames()
            .map(key => reviewLine(t(key), money(prices[key])))
            .join("");

        review.innerHTML = `
            <div class="booking-review-group">
                <h4>${language() === "ar" ? "تفاصيل الزيارة" : "VISIT DETAILS"}</h4>
                ${reviewLine(language() === "ar" ? "التاريخ" : "Date", formatDate(dateInput.value))}
                ${reviewLine(language() === "ar" ? "وقت الوصول" : "Arrival", formatTime())}
            </div>

            <div class="booking-review-group">
                <h4>${language() === "ar" ? "التذاكر" : "TICKETS"}</h4>
                ${ticketLines}
                ${reviewLine(language() === "ar" ? "عدد الزوار" : "Visitors", ticketCount())}
            </div>

            <div class="booking-review-group">
                <h4>${language() === "ar" ? "التجارب الإضافية" : "EXTRA EXPERIENCES"}</h4>
                ${addonLines || `<p>${t("none")}</p>`}
            </div>

            <div class="booking-review-group">
                <h4>${language() === "ar" ? "بيانات الزائر" : "VISITOR DETAILS"}</h4>
                ${reviewLine(language() === "ar" ? "الاسم" : "Name", escapeHTML(details.name))}
                ${reviewLine(language() === "ar" ? "البريد الإلكتروني" : "Email", escapeHTML(details.email))}
                ${reviewLine(language() === "ar" ? "الهاتف" : "Phone", escapeHTML(details.phone))}
            </div>

            <div class="booking-review-group">
                ${reviewLine(t("total"), `<span class="booking-review-total">${money(totalPrice())}</span>`)}
            </div>
        `;
    }

    function createReference() {
        const datePart = new Date()
            .toISOString()
            .slice(2, 10)
            .replaceAll("-", "");

        const randomPart = Math.random()
            .toString(36)
            .slice(2, 7)
            .toUpperCase();

        return `GZ-${datePart}-${randomPart}`;
    }

    function renderConfirmation() {
        const details = visitorDetails();

        if (!state.reference) {
            state.reference = createReference();
        }

        const ticket = document.querySelector("#booking-ticket-preview");

        ticket.innerHTML = `
            <h3>${t("requestTitle")}</h3>
            <p>${t("requestSubtitle")}</p>

            <div class="booking-ticket-reference">
                ${state.reference}
            </div>

            <div class="booking-ticket-preview-grid">
                <div>
                    <span>${language() === "ar" ? "الزائر" : "VISITOR"}</span>
                    <strong>${escapeHTML(details.name)}</strong>
                </div>

                <div>
                    <span>${language() === "ar" ? "التاريخ" : "VISIT DATE"}</span>
                    <strong>${formatDate(dateInput.value)}</strong>
                </div>

                <div>
                    <span>${language() === "ar" ? "عدد الزوار" : "VISITORS"}</span>
                    <strong>${ticketCount()}</strong>
                </div>

                <div>
                    <span>${language() === "ar" ? "وقت الوصول" : "ARRIVAL"}</span>
                    <strong>${formatTime()}</strong>
                </div>

                <div>
                    <span>${language() === "ar" ? "الإضافات" : "EXTRAS"}</span>
                    <strong>${selectedAddonCount()}</strong>
                </div>

                <div>
                    <span>${language() === "ar" ? "الإجمالي" : "TOTAL"}</span>
                    <strong>${money(totalPrice())}</strong>
                </div>
            </div>

            <p class="booking-ticket-status">${t("notConfirmed")}</p>
        `;

        document.querySelector(".booking-confirmation-card > p").textContent =
            t("success");

        mainSection.hidden = true;
        confirmation.hidden = false;
        document.body.style.overflow = "hidden";

        confirmation.querySelector("#booking-print").focus();
    }

    document.querySelectorAll("[data-quantity]").forEach(button => {
        button.addEventListener("click", () => {
            const key = button.dataset.quantity;
            const change = Number(button.dataset.change);
            const nextValue = state[key] + change;

            if (nextValue < 0 || nextValue > 20) return;

            state[key] = nextValue;
            updateQuantities();
        });
    });

    document.querySelectorAll("[data-addon]").forEach(button => {
        button.addEventListener("click", () => {
            const key = button.dataset.addon;
            state.addons[key] = !state.addons[key];
            updateAddons();
        });
    });

    dateInput.addEventListener("change", updateSummary);
    timeInput.addEventListener("change", updateSummary);

    document.querySelector("#booking-to-details").addEventListener("click", () => {
        if (validateTickets()) showStep(1);
    });

    document.querySelector("#booking-to-review").addEventListener("click", () => {
        if (!validateDetails()) return;

        renderReview();
        showStep(2);
    });

    document.querySelectorAll("[data-back]").forEach(button => {
        button.addEventListener("click", () => {
            showStep(Number(button.dataset.back));
        });
    });

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (!validateTickets()) {
            showStep(0);
            return;
        }

        if (!validateDetails()) {
            showStep(1);
            return;
        }

        renderConfirmation();
    });

    document.querySelector("#booking-print").addEventListener("click", () => {
        window.print();
    });

    document.querySelector("#booking-new").addEventListener("click", () => {
        form.reset();

        state.adult = 0;
        state.child = 0;
        state.family = 0;
        state.reference = null;
        state.step = 0;

        Object.keys(state.addons).forEach(key => {
            state.addons[key] = false;
        });

        confirmation.hidden = true;
        mainSection.hidden = false;
        document.body.style.overflow = "";

        clearErrors();
        updateQuantities();
        updateAddons();
        showStep(0);

        document.querySelector("#booking-form").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    document.querySelectorAll(".booking-faq-question").forEach(button => {
        button.addEventListener("click", () => {
            const isOpen = button.getAttribute("aria-expanded") === "true";

            document.querySelectorAll(".booking-faq-question").forEach(other => {
                other.setAttribute("aria-expanded", "false");
                other.nextElementSibling.hidden = true;
            });

            if (!isOpen) {
                button.setAttribute("aria-expanded", "true");
                button.nextElementSibling.hidden = false;
            }
        });
    });

    function updateLanguage() {
        const lang = language();

        document.querySelectorAll(".booking-page [data-en][data-ar]").forEach(element => {
            element.innerHTML = element.dataset[lang];
        });

        document.title = lang === "ar"
            ? "خطط لزيارتك | حديقة حيوان الجيزة"
            : "Plan Your Visit | Giza Zoo";

        updateQuantities();
        updateAddons();

        if (state.step === 2) renderReview();

        if (!confirmation.hidden && state.reference) {
            renderConfirmation();
        }
    }

    const languageObserver = new MutationObserver(updateLanguage);

    languageObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang", "dir"]
    });

    function initializeAnimations() {
        if (
            !window.gsap ||
            !window.ScrollTrigger ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) return;

        gsap.registerPlugin(ScrollTrigger);

        const motion = gsap.matchMedia();

        motion.add("(prefers-reduced-motion: no-preference)", () => {
            const heroTimeline = gsap.timeline({
                defaults: { ease: "power3.out" }
            });

            heroTimeline
                .from(".booking-hero-top > *", {
                    opacity: 0,
                    y: -20,
                    duration: 0.8,
                    stagger: 0.15
                }, 0)
                .from(".booking-hero-heading p", {
                    opacity: 0,
                    x: -25,
                    duration: 0.8
                }, 0.2)
                .from(".booking-hero-heading h1", {
                    opacity: 0,
                    y: 65,
                    duration: 1.2,
                    ease: "power4.out"
                }, 0.35)
                .from(".booking-hero-bottom", {
                    opacity: 0,
                    y: 15,
                    duration: 0.8
                }, 0.65);

            gsap.to(".booking-hero-image", {
                scale: 1.12,
                yPercent: 5,
                ease: "none",
                scrollTrigger: {
                    trigger: ".booking-hero",
                    start: "top top",
                    end: "bottom top",
                    scrub: true
                }
            });

            gsap.utils.toArray(
                ".booking-intro-layout, .booking-section-heading, .booking-info-grid article, .booking-faq-item"
            ).forEach(element => {
                gsap.from(element, {
                    opacity: 0,
                    y: 30,
                    duration: 0.8,
                    ease: "power2.out",
                    clearProps: "opacity,transform",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 88%",
                        once: true
                    }
                });
            });

            gsap.utils.toArray(".booking-experience-card").forEach((element, index) => {
                gsap.from(element, {
                    opacity: 0,
                    y: 45,
                    duration: 0.9,
                    delay: index * 0.12,
                    ease: "power3.out",
                    clearProps: "opacity,transform",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 85%",
                        once: true
                    }
                });
            });

            gsap.from(".booking-xr-visual", {
                opacity: 0,
                x: 35,
                duration: 1,
                ease: "power2.out",
                clearProps: "opacity,transform",
                scrollTrigger: {
                    trigger: ".booking-xr-banner",
                    start: "top 80%",
                    once: true
                }
            });

            gsap.from(".booking-closing-content > *", {
                opacity: 0,
                y: 35,
                duration: 0.8,
                stagger: 0.15,
                ease: "power2.out",
                clearProps: "opacity,transform",
                scrollTrigger: {
                    trigger: ".booking-closing",
                    start: "top 80%",
                    once: true
                }
            });
        });
    }

    updateQuantities();
    updateAddons();
    updateLanguage();
    showStep(0);
    initializeAnimations();

})();
