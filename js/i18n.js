(function () {
  "use strict";

  /**
   * Language configuration.
   * To add a new language:
   * 1. Add a JSON file in i18n/<code>.json
   * 2. Add one entry to I18N_CONFIG.languages below.
   */
  var I18N_CONFIG = {
    defaultLang: "en",
    storageKey: "portfolio_lang",
    languages: [
      { code: "kk", label: "KK", nativeName: "Қазақша", file: "i18n/kk.json" },
      { code: "ru", label: "RU", nativeName: "Русский", file: "i18n/ru.json" },
      { code: "en", label: "EN", nativeName: "English", file: "i18n/en.json" },
      { code: "tr", label: "TR", nativeName: "Türkçe", file: "i18n/tr.json" },
      { code: "ko", label: "KO", nativeName: "한국어", file: "i18n/ko.json" }
    ]
  };

  /**
   * Built-in English fallback dictionary so pages never render blank
   * if localStorage is blocked, JSON files fail to load, or a key is missing.
   */
  var EN_FALLBACK = {
    meta: {
      siteName: "Bagdat Alua",
      homeTitle: "Bagdat Alua — Personal Portfolio",
      homeDescription: "Personal portfolio website of Bagdat Alua, Information Systems student at KBTU.",
      educationTitle: "Education & Future Plans — Bagdat Alua",
      educationDescription: "Academic background at KBTU (SITE, Information Systems, Year 3), Gymnasium No. 140 named after Mukagali Makataev, and future plans in app and game design and development.",
      subjectsTitle: "Subjects Completed — Bagdat Alua",
      subjectsDescription: "Overview of completed university subjects: IT Audit, Gamification, Turkish, and Web Development.",
      projectsTitle: "Projects — Bagdat Alua",
      projectsDescription: "Projects by Bagdat Alua, including this static multilingual personal portfolio website.",
      hobbiesTitle: "Hobbies & Achievements — Bagdat Alua",
      hobbiesDescription: "Hobbies, achievements, and extracurricular leadership including Tumar Orchestra at KBTU."
    },
    a11y: {
      skipToContent: "Skip to main content",
      primaryNav: "Primary navigation",
      languageSwitcher: "Language selector",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      avatarAlt: "Illustrated portrait avatar of Bagdat Alua"
    },
    nav: {
      home: "Home",
      education: "Education",
      subjects: "Subjects",
      projects: "Projects",
      hobbies: "Hobbies"
    },
    lang: {
      label: "Language",
      kk: "Қазақша",
      ru: "Русский",
      en: "English",
      tr: "Türkçe",
      ko: "한국어"
    },
    home: {
      kicker: "KBTU · SITE · Information Systems · Year 3",
      headline: "Bagdat Alua",
      intro: "Third-year Information Systems student at the Kazakh-British Technical University (KBTU), School of Information Technology and Engineering (SITE).",
      langPrompt: "Choose your preferred language",
      ctaEducation: "Education & Future Plans",
      ctaProjects: "View Projects",
      overviewHeading: "Portfolio Sections",
      cardEducationTitle: "Education & Future Plans",
      cardEducationDesc: "KBTU, School of Information Technology and Engineering (SITE), Gymnasium No. 140, and goals in app and game design and development.",
      cardSubjectsTitle: "Subjects Completed",
      cardSubjectsDesc: "IT Audit, Gamification, Turkish, and Web Development, with space for personal reflections.",
      cardProjectsTitle: "Projects",
      cardProjectsDesc: "This multilingual static portfolio website built with AI-assisted \"vibe coding\" and upcoming work.",
      cardHobbiesTitle: "Hobbies & Achievements",
      cardHobbiesDesc: "Tumar Orchestra leadership, awards, music and modeling graduation, languages, and drawing."
    },
    education: {
      kicker: "Academic Background",
      title: "Education & Future Plans",
      lead: "Current university studies in Information Systems and prior secondary education in Almaty.",
      universityLabel: "University",
      universityValue: "Kazakh-British Technical University (KBTU)",
      facultyLabel: "Faculty",
      facultyValue: "School of Information Technology and Engineering (SITE)",
      majorLabel: "Major",
      majorValue: "Information Systems",
      yearLabel: "Year of study",
      yearValue: "Year 3",
      schoolLabel: "Previous school",
      schoolValue: "Gymnasium No. 140 named after Mukagali Makataev, Almaty",
      futureHeading: "Future Plans",
      futureText: "Become a designer and developer of apps and games.",
      futureTodo: "TODO: Add specific areas of interest in app and game design or upcoming learning milestones."
    },
    subjects: {
      kicker: "Coursework",
      title: "Subjects Completed",
      lead: "Selected university subjects completed so far, with placeholders for personal takeaways.",
      todoLabel: "TODO — Personal notes",
      itAuditTitle: "IT Audit",
      itAuditDesc: "Examines methods for evaluating information systems, internal controls, security compliance, and operational risk.",
      itAuditTodo: "TODO: Add what I personally learned in IT Audit.",
      gamificationTitle: "Gamification",
      gamificationDesc: "Explores how game mechanics, feedback loops, and progression systems support engagement in non-game contexts.",
      gamificationTodo: "TODO: Add what I personally learned in Gamification.",
      turkishTitle: "Turkish",
      turkishDesc: "Covers foundational Turkish vocabulary, grammar, pronunciation, and everyday communication skills.",
      turkishTodo: "TODO: Add what I personally learned in Turkish.",
      webDevTitle: "Web Development",
      webDevDesc: "Introduces building structured, responsive, and accessible web pages using core front-end standards.",
      webDevTodo: "TODO: Add what I personally learned in Web Development."
    },
    projects: {
      kicker: "Work",
      title: "Projects",
      lead: "Completed and upcoming work in web design and development.",
      portfolioTitle: "Personal Portfolio Website",
      portfolioMeta: "HTML · CSS · Vanilla JavaScript · 5 Languages",
      portfolioDesc: "This personal website, built with AI-assisted \"vibe coding\" as a lightweight static site with multi-language support and accessible responsive pages.",
      portfolioLink: "Open Home Page",
      portfolioTodo: "TODO: Add a safe source repository link once published and personal notes on the build process.",
      upcomingTitle: "TODO: Future Projects",
      upcomingMeta: "Placeholder",
      upcomingDesc: "TODO: Add upcoming university, design, or app and game development projects with safe public links."
    },
    hobbies: {
      kicker: "Life Beyond Class",
      title: "Hobbies, Achievements & Extracurricular",
      lead: "Orchestra leadership, recognitions, creative training, and personal interests.",
      extracurricularHeading: "Extracurricular",
      orchestraTitle: "Tumar Orchestra — KBTU",
      orchestraRole: "President of the university orchestra",
      orchestraDesc: "Serving as President of the KBTU university orchestra \"Tumar Orchestra\".",
      orchestraTodo: "TODO: Add notable performances or team coordination details if desired.",
      achievementsHeading: "Achievements",
      achBestStudentTitle: "Best Student of Asia 2026",
      achBestStudentOrg: "Awarded by Republican Innovation Center \"Zhana Kazakhstan\"",
      achAvantoTitle: "Avanto Modeling Agency",
      achAvantoDesc: "Graduated from the modeling agency \"Avanto\".",
      achTchaikovskyTitle: "Music School (College named after Tchaikovsky)",
      achTchaikovskyDesc: "Graduated from the music school (college named after Tchaikovsky).",
      hobbiesHeading: "Hobbies",
      hobbyLanguagesTitle: "Learning Languages",
      hobbyLanguagesDesc: "Korean and Turkish.",
      hobbyDrawingTitle: "Drawing",
      hobbyDrawingDesc: "Creative drawing and visual sketching.",
      hobbyDrawingTodo: "TODO: Add preferred media or selected original drawings if desired."
    },
    footer: {
      telegramLabel: "Telegram",
      telegramHandle: "@aluashkb",
      privacy: "Privacy note: No phone numbers, addresses, emails, grades, ID numbers, or documents are published on this site. Only your language preference is saved in browser storage.",
      copyright: "Bagdat Alua"
    }
  };

  var cache = { en: EN_FALLBACK };
  var currentLang = I18N_CONFIG.defaultLang;

  function findLanguage(code) {
    for (var i = 0; i < I18N_CONFIG.languages.length; i += 1) {
      if (I18N_CONFIG.languages[i].code === code) {
        return I18N_CONFIG.languages[i];
      }
    }
    return null;
  }

  function safeGetStorage(key) {
    try {
      return window.localStorage ? window.localStorage.getItem(key) : null;
    } catch (_err) {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch (_err) {
      /* Storage may be unavailable in private mode; continue gracefully */
    }
  }

  function resolveKey(dict, keyPath) {
    if (!dict || !keyPath) {
      return null;
    }
    var parts = keyPath.split(".");
    var cursor = dict;
    for (var i = 0; i < parts.length; i += 1) {
      if (cursor && Object.prototype.hasOwnProperty.call(cursor, parts[i])) {
        cursor = cursor[parts[i]];
      } else {
        return null;
      }
    }
    return typeof cursor === "string" ? cursor : null;
  }

  function getTranslation(activeDict, fallbackDict, keyPath) {
    var value = resolveKey(activeDict, keyPath);
    if (value !== null && value !== "") {
      return value;
    }
    var enValue = resolveKey(fallbackDict, keyPath);
    if (enValue !== null && enValue !== "") {
      return enValue;
    }
    return resolveKey(EN_FALLBACK, keyPath) || keyPath;
  }

  function fetchDictionary(langCode) {
    var langMeta = findLanguage(langCode);
    if (!langMeta) {
      return Promise.resolve(null);
    }
    if (cache[langCode] && langCode !== "en") {
      return Promise.resolve(cache[langCode]);
    }
    return fetch(langMeta.file, { cache: "no-cache" })
      .then(function (response) {
        if (!response.ok) {
          throw new Error("HTTP " + response.status);
        }
        return response.json();
      })
      .then(function (data) {
        cache[langCode] = data;
        return data;
      })
      .catch(function () {
        return langCode === "en" ? EN_FALLBACK : null;
      });
  }

  function renderLanguageSwitchers() {
    var containers = document.querySelectorAll("[data-lang-switcher]");
    containers.forEach(function (container) {
      container.innerHTML = "";
      I18N_CONFIG.languages.forEach(function (lang) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lang-btn";
        btn.textContent = lang.label;
        btn.setAttribute("data-lang-code", lang.code);
        btn.setAttribute("aria-label", lang.nativeName);
        btn.setAttribute("title", lang.nativeName);
        btn.setAttribute("aria-pressed", lang.code === currentLang ? "true" : "false");
        btn.addEventListener("click", function () {
          setLanguage(lang.code);
        });
        container.appendChild(btn);
      });
    });
  }

  function updateSwitcherStates() {
    var buttons = document.querySelectorAll("[data-lang-code]");
    buttons.forEach(function (btn) {
      var isActive = btn.getAttribute("data-lang-code") === currentLang;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function applyTranslations(activeDict, fallbackDict) {
    document.documentElement.setAttribute("lang", currentLang);

    var textNodes = document.querySelectorAll("[data-i18n]");
    textNodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var translated = getTranslation(activeDict, fallbackDict, key);
      if (el.tagName === "TITLE") {
        document.title = translated;
      } else {
        el.textContent = translated;
      }
    });

    var contentNodes = document.querySelectorAll("[data-i18n-content]");
    contentNodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n-content");
      el.setAttribute("content", getTranslation(activeDict, fallbackDict, key));
    });

    var attrNodes = document.querySelectorAll("[data-i18n-attr]");
    attrNodes.forEach(function (el) {
      var spec = el.getAttribute("data-i18n-attr");
      if (!spec) {
        return;
      }
      var pairs = spec.split(",");
      pairs.forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length === 2) {
          var attrName = parts[0].trim();
          var key = parts[1].trim();
          el.setAttribute(attrName, getTranslation(activeDict, fallbackDict, key));
        }
      });
    });

    updateSwitcherStates();
  }

  function setLanguage(langCode) {
    var target = findLanguage(langCode) ? langCode : I18N_CONFIG.defaultLang;
    currentLang = target;
    safeSetStorage(I18N_CONFIG.storageKey, target);

    var enPromise = fetchDictionary("en");
    var targetPromise = target === "en" ? enPromise : fetchDictionary(target);

    Promise.all([targetPromise, enPromise]).then(function (results) {
      var activeDict = results[0] || results[1] || EN_FALLBACK;
      var fallbackDict = results[1] || EN_FALLBACK;
      applyTranslations(activeDict, fallbackDict);
      document.dispatchEvent(
        new CustomEvent("portfolio:langchange", { detail: { lang: currentLang } })
      );
    });
  }

  function init() {
    var saved = safeGetStorage(I18N_CONFIG.storageKey);
    var initial = findLanguage(saved) ? saved : I18N_CONFIG.defaultLang;
    currentLang = initial;

    renderLanguageSwitchers();
    /* Synchronous English render first so page is never blank while JSON fetches */
    applyTranslations(EN_FALLBACK, EN_FALLBACK);
    setLanguage(initial);
  }

  window.PortfolioI18n = {
    config: I18N_CONFIG,
    setLanguage: setLanguage,
    getCurrentLanguage: function () {
      return currentLang;
    },
    t: function (key) {
      return getTranslation(cache[currentLang], cache.en, key);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
