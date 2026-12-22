/* Triple A Healthcare — language toggle, clinic filter, WhatsApp booking builder */
(function () {
  "use strict";

  var WA_NUMBER = "8801707635577";

  var I18N = {
    en: {
      skip: "Skip to content",
      navServices: "Services",
      navLocations: "Locations",
      navBook: "Book",
      whatsapp: "WhatsApp",
      heroEyebrow: "Triple A Dental + The Ivory Aesthetics · Uttara, Dhaka",
      heroTitle: "Dental and aesthetic care, together under Triple A Healthcare",
      heroLead: "Triple A Dental and The Ivory Aesthetics, both in Uttara Sector 11. Our focus is comfortable treatment and a calm visit. Book your appointment on WhatsApp.",
      heroCta: "Book on WhatsApp · 01707-635577",
      callCta: "Call 01707-635577",
      daytimeTitle: "Daytime Appointments (12:00 PM – 5:00 PM)",
      daytimeText: "Choose a daytime slot for shorter waits.",
      hoursShort: "Open · 12:00 PM – 10:00 PM",
      filterLabel: "Show:",
      tabAll: "All Clinics",
      servicesEyebrow: "Our services",
      servicesTitle: "Care for your smile and your skin",
      servicesSub: "Choose a clinic above to see its services. For details about any service, message us on WhatsApp.",
      dentalTag: "Dental care · Road 19 & Road 14, Uttara Sector 11",
      ivoryTag: "Aesthetic care · Road 19, Uttara Sector 11",
      svcD1: "Checkup & Consultation",
      svcD2: "Scaling & Polishing",
      svcD3: "Tooth-Colored Filling",
      svcD4: "Root Canal & Crowns",
      svcI1: "Aesthetic Skin Consultation",
      svcI2: "Clinical Facial & Skin Renewal",
      svcI3: "Targeted Tone & Texture Care",
      bookDental: "Book a dental appointment →",
      bookIvory: "Book an aesthetics appointment →",
      servicesNote: "Your dentist or clinician will advise the right care for you after a consultation.",
      howEyebrow: "How booking works",
      howTitle: "Book in three simple steps",
      step1Title: "Fill in the booking form",
      step1Text: "Add your name, choose the clinic, branch and a daytime or evening slot.",
      step2Title: "Send it on WhatsApp",
      step2Text: "The form opens WhatsApp with your request ready. Just press send to 01707-635577.",
      step3Title: "We confirm your time",
      step3Text: "Our team replies on WhatsApp to confirm your appointment.",
      locEyebrow: "Locations & hours",
      locTitle: "Two branches in Uttara Sector 11",
      hoursLabel: "Opening hours",
      hoursValue: "12:00 PM – 10:00 PM",
      hoursValue2: "12:00 PM – 10:00 PM",
      hoursValue3: "12:00 PM – 10:00 PM",
      daytimeLabel: "Daytime appointments",
      daytimeValue: "12:00 PM – 5:00 PM · shorter waits",
      branch1Name: "Road 19 Branch",
      branch1Addr: "House #56, Road 19, Sector 11, Uttara, Dhaka",
      branch1Clinics: "Both Triple A Dental & The Ivory Aesthetics",
      branch2Name: "Road 14 Branch",
      branch2Addr: "House #2, Road 14, Sector 11, Uttara, Dhaka",
      branch2Clinics: "Triple A Dental only",
      mapLink: "Open in Google Maps",
      mapLink2: "Open in Google Maps",
      bookHere: "Book here",
      bookHere2: "Book here",
      bookEyebrow: "WhatsApp booking",
      bookTitle: "Request your appointment",
      bookLead: "Fill in the form and we will open WhatsApp with your request written out. Nothing is sent until you press send.",
      contactPrimary: "Phone / WhatsApp",
      contactSecondary: "Second contact",
      contactHours: "Hours",
      labelName: "Your name",
      errName: "Please enter your name.",
      labelClinic: "Clinic",
      labelBranch: "Branch",
      ivoryBranchHint: "The Ivory Aesthetics is at the Road 19 branch only.",
      labelSlot: "Preferred time",
      slotDay: "Daytime",
      slotDayTime: "12:00 PM – 5:00 PM",
      slotDayNote: "Shorter waits",
      slotEve: "Evening",
      slotEveTime: "5:00 PM – 10:00 PM",
      previewLabel: "Message preview",
      submitBtn: "Send on WhatsApp",
      footerTag: "Triple A Dental + The Ivory Aesthetics · Uttara Sector 11, Dhaka",
      footerPhone: "Phone / WhatsApp:",
      footerSecond: "Second contact:",
      footerHours: "Hours:",
      docTitle: "Triple A Healthcare — Triple A Dental & The Ivory Aesthetics, Uttara, Dhaka"
    },
    bn: {
      skip: "মূল অংশে যান",
      navServices: "সেবাসমূহ",
      navLocations: "ঠিকানা",
      navBook: "বুকিং",
      whatsapp: "হোয়াটসঅ্যাপ",
      heroEyebrow: "ট্রিপল এ ডেন্টাল + দ্য আইভরি অ্যাসথেটিক্স · উত্তরা, ঢাকা",
      heroTitle: "ট্রিপল এ হেলথকেয়ারের অধীনে ডেন্টাল ও অ্যাসথেটিক সেবা, একসাথে",
      heroLead: "ট্রিপল এ ডেন্টাল ও দ্য আইভরি অ্যাসথেটিক্স, দুটোই উত্তরা সেক্টর ১১-এ। আমাদের লক্ষ্য আরামদায়ক চিকিৎসা ও শান্ত পরিবেশে সেবা। হোয়াটসঅ্যাপে আপনার অ্যাপয়েন্টমেন্ট বুক করুন।",
      heroCta: "হোয়াটসঅ্যাপে বুক করুন · ০১৭০৭-৬৩৫৫৭৭",
      callCta: "কল করুন ০১৭০৭-৬৩৫৫৭৭",
      daytimeTitle: "দিনের অ্যাপয়েন্টমেন্ট (দুপুর ১২:০০ – বিকেল ৫:০০)",
      daytimeText: "কম অপেক্ষার জন্য দিনের সময় বেছে নিন।",
      hoursShort: "খোলা · দুপুর ১২:০০ – রাত ১০:০০",
      filterLabel: "দেখুন:",
      tabAll: "সব ক্লিনিক",
      servicesEyebrow: "আমাদের সেবা",
      servicesTitle: "আপনার হাসি ও ত্বকের যত্ন",
      servicesSub: "কোনো ক্লিনিকের সেবা দেখতে উপরে সেই ক্লিনিক বেছে নিন। যেকোনো সেবার বিস্তারিত জানতে হোয়াটসঅ্যাপে মেসেজ করুন।",
      dentalTag: "ডেন্টাল সেবা · রোড ১৯ ও রোড ১৪, উত্তরা সেক্টর ১১",
      ivoryTag: "অ্যাসথেটিক সেবা · রোড ১৯, উত্তরা সেক্টর ১১",
      svcD1: "চেকআপ ও পরামর্শ",
      svcD2: "স্কেলিং ও পলিশিং",
      svcD3: "দাঁতের রঙের ফিলিং",
      svcD4: "রুট ক্যানেল ও ক্রাউন",
      svcI1: "অ্যাসথেটিক স্কিন পরামর্শ",
      svcI2: "ক্লিনিক্যাল ফেসিয়াল ও স্কিন রিনিউয়াল",
      svcI3: "টোন ও টেক্সচার কেয়ার",
      bookDental: "ডেন্টাল অ্যাপয়েন্টমেন্ট বুক করুন →",
      bookIvory: "অ্যাসথেটিক্স অ্যাপয়েন্টমেন্ট বুক করুন →",
      servicesNote: "পরামর্শের পর আপনার ডেন্টিস্ট বা চিকিৎসক আপনার জন্য সঠিক সেবা জানাবেন।",
      howEyebrow: "বুকিং যেভাবে হয়",
      howTitle: "তিনটি সহজ ধাপে বুক করুন",
      step1Title: "বুকিং ফর্ম পূরণ করুন",
      step1Text: "আপনার নাম লিখুন, ক্লিনিক, শাখা এবং দিনের বা সন্ধ্যার সময় বেছে নিন।",
      step2Title: "হোয়াটসঅ্যাপে পাঠান",
      step2Text: "ফর্ম থেকে আপনার অনুরোধসহ হোয়াটসঅ্যাপ খুলবে। শুধু ০১৭০৭-৬৩৫৫৭৭ নম্বরে সেন্ড চাপুন।",
      step3Title: "আমরা সময় নিশ্চিত করব",
      step3Text: "আমাদের টিম হোয়াটসঅ্যাপে উত্তর দিয়ে আপনার অ্যাপয়েন্টমেন্ট নিশ্চিত করবে।",
      locEyebrow: "ঠিকানা ও সময়",
      locTitle: "উত্তরা সেক্টর ১১-এ দুটি শাখা",
      hoursLabel: "খোলার সময়",
      hoursValue: "দুপুর ১২:০০ – রাত ১০:০০",
      hoursValue2: "দুপুর ১২:০০ – রাত ১০:০০",
      hoursValue3: "দুপুর ১২:০০ – রাত ১০:০০",
      daytimeLabel: "দিনের অ্যাপয়েন্টমেন্ট",
      daytimeValue: "দুপুর ১২:০০ – বিকেল ৫:০০ · কম অপেক্ষা",
      branch1Name: "রোড ১৯ শাখা",
      branch1Addr: "বাড়ি #৫৬, রোড ১৯, সেক্টর ১১, উত্তরা, ঢাকা",
      branch1Clinics: "ট্রিপল এ ডেন্টাল ও দ্য আইভরি অ্যাসথেটিক্স দুটোই",
      branch2Name: "রোড ১৪ শাখা",
      branch2Addr: "বাড়ি #২, রোড ১৪, সেক্টর ১১, উত্তরা, ঢাকা",
      branch2Clinics: "শুধু ট্রিপল এ ডেন্টাল",
      mapLink: "গুগল ম্যাপে দেখুন",
      mapLink2: "গুগল ম্যাপে দেখুন",
      bookHere: "এখানে বুক করুন",
      bookHere2: "এখানে বুক করুন",
      bookEyebrow: "হোয়াটসঅ্যাপ বুকিং",
      bookTitle: "আপনার অ্যাপয়েন্টমেন্টের অনুরোধ জানান",
      bookLead: "ফর্মটি পূরণ করুন, আপনার অনুরোধ লেখা অবস্থায় হোয়াটসঅ্যাপ খুলবে। আপনি সেন্ড না চাপা পর্যন্ত কিছুই পাঠানো হবে না।",
      contactPrimary: "ফোন / হোয়াটসঅ্যাপ",
      contactSecondary: "দ্বিতীয় যোগাযোগ",
      contactHours: "সময়",
      labelName: "আপনার নাম",
      errName: "অনুগ্রহ করে আপনার নাম লিখুন।",
      labelClinic: "ক্লিনিক",
      labelBranch: "শাখা",
      ivoryBranchHint: "দ্য আইভরি অ্যাসথেটিক্স শুধু রোড ১৯ শাখায় আছে।",
      labelSlot: "পছন্দের সময়",
      slotDay: "দিনের বেলা",
      slotDayTime: "দুপুর ১২:০০ – বিকেল ৫:০০",
      slotDayNote: "কম অপেক্ষা",
      slotEve: "সন্ধ্যা",
      slotEveTime: "বিকেল ৫:০০ – রাত ১০:০০",
      previewLabel: "মেসেজের প্রিভিউ",
      submitBtn: "হোয়াটসঅ্যাপে পাঠান",
      footerTag: "ট্রিপল এ ডেন্টাল + দ্য আইভরি অ্যাসথেটিক্স · উত্তরা সেক্টর ১১, ঢাকা",
      footerPhone: "ফোন / হোয়াটসঅ্যাপ:",
      footerSecond: "দ্বিতীয় যোগাযোগ:",
      footerHours: "সময়:",
      docTitle: "ট্রিপল এ হেলথকেয়ার — ট্রিপল এ ডেন্টাল ও দ্য আইভরি অ্যাসথেটিক্স, উত্তরা, ঢাকা"
    }
  };

  var CLINICS = {
    dental: { en: "Triple A Dental", bn: "ট্রিপল এ ডেন্টাল" },
    ivory: { en: "The Ivory Aesthetics", bn: "দ্য আইভরি অ্যাসথেটিক্স" }
  };

  var BRANCHES = {
    road19: {
      clinics: ["dental", "ivory"],
      en: "House #56, Road 19, Sector 11, Uttara, Dhaka",
      bn: "বাড়ি #৫৬, রোড ১৯, সেক্টর ১১, উত্তরা, ঢাকা"
    },
    road14: {
      clinics: ["dental"],
      en: "House #2, Road 14, Sector 11, Uttara, Dhaka",
      bn: "বাড়ি #২, রোড ১৪, সেক্টর ১১, উত্তরা, ঢাকা"
    }
  };

  var state = { lang: "en", filter: "all" };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var form = $("#bookingForm");
  var nameInput = $("#patientName");
  var nameError = $("#nameError");
  var clinicSelect = $("#clinicSelect");
  var branchSelect = $("#branchSelect");
  var branchHint = $("#branchHint");
  var preview = $("#messagePreview");

  function t(key) {
    var dict = I18N[state.lang] || I18N.en;
    return dict[key] != null ? dict[key] : I18N.en[key];
  }

  /* ---------- Language ---------- */
  function applyLanguage(lang) {
    state.lang = lang === "bn" ? "bn" : "en";
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach(function (el) {
      var val = t(el.getAttribute("data-i18n"));
      if (val != null) el.textContent = val;
    });
    document.title = t("docTitle");
    $$(".lang-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    renderClinicOptions();
    renderBranchOptions();
    updatePreview();
    try { localStorage.setItem("tah-lang", state.lang); } catch (e) { /* ignore */ }
  }

  /* ---------- Clinic filter ---------- */
  function applyFilter(filter) {
    state.filter = ["all", "dental", "ivory"].indexOf(filter) >= 0 ? filter : "all";
    $$(".tab").forEach(function (tab) {
      var active = tab.getAttribute("data-filter") === state.filter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    $$("[data-clinic]").forEach(function (el) {
      var c = el.getAttribute("data-clinic");
      var show = state.filter === "all" || c === "both" || c === state.filter;
      el.classList.toggle("is-hidden", !show);
    });
    if (state.filter !== "all") {
      clinicSelect.value = state.filter;
      renderBranchOptions();
      updatePreview();
    }
  }

  /* ---------- Booking builder ---------- */
  function renderClinicOptions() {
    var current = clinicSelect.value || "dental";
    $$("option", clinicSelect).forEach(function (opt) {
      opt.textContent = CLINICS[opt.value][state.lang];
    });
    clinicSelect.value = current;
  }

  function renderBranchOptions() {
    var clinic = clinicSelect.value;
    var previous = branchSelect.value;
    branchSelect.innerHTML = "";
    Object.keys(BRANCHES).forEach(function (key) {
      if (BRANCHES[key].clinics.indexOf(clinic) < 0) return;
      var opt = document.createElement("option");
      opt.value = key;
      opt.textContent = BRANCHES[key][state.lang];
      branchSelect.appendChild(opt);
    });
    if (previous && BRANCHES[previous] && BRANCHES[previous].clinics.indexOf(clinic) >= 0) {
      branchSelect.value = previous;
    }
    branchHint.hidden = clinic !== "ivory";
  }

  function selectedSlot() {
    var checked = $("input[name='slot']:checked", form);
    return checked ? checked.value : "day";
  }

  function buildMessage() {
    var name = nameInput.value.trim();
    var clinic = CLINICS[clinicSelect.value][state.lang];
    var branchKey = branchSelect.value || "road19";
    var branch = BRANCHES[branchKey][state.lang];
    var slot = selectedSlot();

    if (state.lang === "bn") {
      var bnSlot = slot === "day" ? "দিনের বেলা (দুপুর ১২:০০ – বিকেল ৫:০০)" : "সন্ধ্যা (বিকেল ৫:০০ – রাত ১০:০০)";
      return [
        "আসসালামু আলাইকুম, ট্রিপল এ হেলথকেয়ার।",
        "আমি একটি অ্যাপয়েন্টমেন্ট বুক করতে চাই।",
        "নাম: " + (name || "—"),
        "ক্লিনিক: " + clinic,
        "শাখা: " + branch,
        "পছন্দের সময়: " + bnSlot
      ].join("\n");
    }
    var enSlot = slot === "day" ? "Daytime (12:00 PM – 5:00 PM)" : "Evening (5:00 PM – 10:00 PM)";
    return [
      "Hello Triple A Healthcare,",
      "I would like to book an appointment.",
      "Name: " + (name || "—"),
      "Clinic: " + clinic,
      "Branch: " + branch,
      "Preferred time: " + enSlot
    ].join("\n");
  }

  function updatePreview() {
    preview.textContent = buildMessage();
    preview.lang = state.lang;
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!nameInput.value.trim()) {
      nameError.hidden = false;
      nameInput.setAttribute("aria-invalid", "true");
      nameInput.focus();
      return;
    }
    nameError.hidden = true;
    nameInput.removeAttribute("aria-invalid");
    var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(buildMessage());
    window.open(url, "_blank", "noopener");
  }

  /* ---------- Init ---------- */
  function init() {
    $$(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { applyLanguage(btn.getAttribute("data-lang")); });
    });
    $$(".tab").forEach(function (tab) {
      tab.addEventListener("click", function () { applyFilter(tab.getAttribute("data-filter")); });
    });
    $$("[data-book-clinic]").forEach(function (link) {
      link.addEventListener("click", function () {
        clinicSelect.value = link.getAttribute("data-book-clinic");
        renderBranchOptions();
        updatePreview();
      });
    });
    $$("[data-book-branch]").forEach(function (link) {
      link.addEventListener("click", function () {
        var b = link.getAttribute("data-book-branch");
        if (b === "road14") clinicSelect.value = "dental";
        renderBranchOptions();
        branchSelect.value = b;
        updatePreview();
      });
    });

    clinicSelect.addEventListener("change", function () { renderBranchOptions(); updatePreview(); });
    branchSelect.addEventListener("change", updatePreview);
    nameInput.addEventListener("input", function () {
      if (nameInput.value.trim()) { nameError.hidden = true; nameInput.removeAttribute("aria-invalid"); }
      updatePreview();
    });
    $$("input[name='slot']", form).forEach(function (r) { r.addEventListener("change", updatePreview); });
    form.addEventListener("submit", onSubmit);

    var year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());

    var saved = "en";
    try { saved = localStorage.getItem("tah-lang") || "en"; } catch (e) { /* ignore */ }
    renderBranchOptions();
    applyLanguage(saved);
    applyFilter("all");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
