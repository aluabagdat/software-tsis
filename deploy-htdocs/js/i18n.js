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
    sessionPrefix: "portfolio_i18n_dict_",
    requestTimeoutMs: 5000,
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
   * if storage is blocked, JSON files fail to load, or a key is missing.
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
      headerLanguageSwitcher: "Header language selector",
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
      cardSubjectsDesc: "IT Audit, Gamification, Turkish, and Web Development, along with personal notes.",
      cardProjectsTitle: "Projects",
      cardProjectsDesc: "This multilingual static portfolio website and the SmartDorm team project.",
      cardHobbiesTitle: "Hobbies & Achievements",
      cardHobbiesDesc: "Tumar Orchestra leadership, awards, music and modeling graduation, languages, and drawing."
    },
    education: {
      kicker: "Academic Background",
      title: "Education & Future Plans",
      lead: "Current university studies in Information Systems and prior secondary education in Almaty.",
      detailsHeading: "Academic Details",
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
      futureDetails: "I want to develop my UI/UX design skills, learn mobile application and game development, and create my own digital projects."
    },
    subjects: {
      kicker: "Coursework",
      title: "Subjects Completed",
      lead: "Selected university subjects completed so far and personal notes.",
      listHeading: "Completed Subjects List",
      itAuditTitle: "IT Audit",
      itAuditDesc: "Examines methods for evaluating information systems, internal controls, security compliance, and operational risk.",
      itAuditNote: "We worked through a range of real-life cases and situations.",
      gamificationTitle: "Gamification",
      gamificationDesc: "Explores how game mechanics, feedback loops, and progression systems support engagement in non-game contexts.",
      gamificationNote: "We studied cases of gamification in practice.",
      turkishTitle: "Turkish",
      turkishDesc: "Covers foundational Turkish vocabulary, grammar, pronunciation, and everyday communication skills.",
      turkishNote: "My current level is about A2.",
      webDevTitle: "Web Development",
      webDevDesc: "Introduces building structured, responsive, and accessible web pages using core front-end standards.",
      webDevNote: "With a team, I built SmartDorm, a dormitory booking project."
    },
    projects: {
      kicker: "Work",
      title: "Projects",
      lead: "Web design and development projects, including this portfolio and the SmartDorm team project.",
      listHeading: "Project List",
      portfolioTitle: "Personal Portfolio Website",
      portfolioMeta: "HTML · CSS · Vanilla JavaScript · 5 Languages",
      portfolioDesc: "This personal website, built with AI-assisted \"vibe coding\" as a lightweight static site with multi-language support and accessible responsive pages.",
      portfolioLink: "Open Home Page",
      portfolioProcess: "This portfolio was developed using an AI-assisted vibe-coding approach, with attention to multilingual support, responsive design, accessibility, and privacy.",
      smartDormTitle: "SmartDorm",
      smartDormMeta: "Team project · Web Development course",
      smartDormDesc: "A web project for a university dormitory where residents can book rooms, a table in the canteen, a place in the library and more."
    },
    hobbies: {
      kicker: "Life Beyond Class",
      title: "Hobbies, Achievements & Extracurricular",
      lead: "Orchestra leadership, recognitions, creative training, and personal interests.",
      extracurricularHeading: "Extracurricular",
      orchestraTitle: "Tumar Orchestra — KBTU",
      orchestraRole: "President of the university orchestra",
      orchestraDesc: "Serving as President of the KBTU university orchestra \"Tumar Orchestra\".",
      orchestraDetails: "President since early 2026. Every year the orchestra gives a large reporting concert for about 400 people.",
      achievementsHeading: "Achievements",
      achBestStudentTitle: "Best Student of Asia 2026",
      achBestStudentOrg: "Awarded by Republican Innovation Center \"Zhana Kazakhstan\"",
      achAvantoTitle: "Avanto Modeling Agency",
      achAvantoDesc: "Graduated from the modeling agency \"Avanto\".",
      achTchaikovskyMeta: "Tchaikovsky",
      achTchaikovskyTitle: "Music School (College named after Tchaikovsky)",
      achTchaikovskyDesc: "Graduated from the music school (college named after Tchaikovsky).",
      hobbiesHeading: "Hobbies",
      hobbyLanguagesTitle: "Learning Languages",
      hobbyLanguagesDesc: "Korean and Turkish.",
      hobbyDrawingTitle: "Drawing",
      hobbyDrawingDesc: "Creative drawing and visual sketching.",
      hobbyDrawingNote: "I draw sketches."
    },
    footer: {
      telegramLabel: "Telegram",
      telegramHandle: "@aluashkb",
      privacy: "Privacy: This static site uses no forms, cookies, analytics, or data collection. Browser storage (localStorage and sessionStorage) is used only locally to remember your chosen language and cache translations.",
      copyright: "Bagdat Alua"
    }
  };

  var cache = { en: EN_FALLBACK };
  var currentLang = I18N_CONFIG.defaultLang;
  var requestSeq = 0;

  function findLanguage(code) {
    for (var i = 0; i < I18N_CONFIG.languages.length; i += 1) {
      if (I18N_CONFIG.languages[i].code === code) {
        return I18N_CONFIG.languages[i];
      }
    }
    return null;
  }

  function isValidDictionary(data) {
    return (
      Boolean(data) &&
      typeof data === "object" &&
      !Array.isArray(data) &&
      Boolean(data.meta) &&
      typeof data.meta === "object" &&
      !Array.isArray(data.meta) &&
      Boolean(data.nav) &&
      typeof data.nav === "object" &&
      !Array.isArray(data.nav)
    );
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

  function readSessionCache(langCode) {
    try {
      if (!window.sessionStorage) {
        return null;
      }
      var raw = window.sessionStorage.getItem(I18N_CONFIG.sessionPrefix + langCode);
      if (!raw) {
        return null;
      }
      var parsed = JSON.parse(raw);
      return isValidDictionary(parsed) ? parsed : null;
    } catch (_err) {
      return null;
    }
  }

  function writeSessionCache(langCode, dict) {
    try {
      if (window.sessionStorage && isValidDictionary(dict)) {
        window.sessionStorage.setItem(I18N_CONFIG.sessionPrefix + langCode, JSON.stringify(dict));
      }
    } catch (_err) {
      /* Session storage quota/private mode error; ignore */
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

  function fetchWithTimeout(url, timeoutMs) {
    if (typeof window.AbortController === "function") {
      var controller = new AbortController();
      var timerId = window.setTimeout(function () {
        controller.abort();
      }, timeoutMs);

      return fetch(url, { signal: controller.signal }).then(
        function (response) {
          window.clearTimeout(timerId);
          return response;
        },
        function (err) {
          window.clearTimeout(timerId);
          throw err;
        }
      );
    }

    return new Promise(function (resolve, reject) {
      var settled = false;
      var timerId = window.setTimeout(function () {
        if (!settled) {
          settled = true;
          reject(new Error("Translation request timed out"));
        }
      }, timeoutMs);

      fetch(url).then(
        function (response) {
          if (!settled) {
            settled = true;
            window.clearTimeout(timerId);
            resolve(response);
          }
        },
        function (err) {
          if (!settled) {
            settled = true;
            window.clearTimeout(timerId);
            reject(err);
          }
        }
      );
    });
  }

  function fetchDictionary(langCode) {
    var langMeta = findLanguage(langCode);
    if (!langMeta) {
      return Promise.resolve(null);
    }

    if (cache[langCode] && isValidDictionary(cache[langCode])) {
      return Promise.resolve(cache[langCode]);
    }

    var sessionDict = readSessionCache(langCode);
    if (sessionDict) {
      cache[langCode] = sessionDict;
      return Promise.resolve(sessionDict);
    }

    return fetchWithTimeout(langMeta.file, I18N_CONFIG.requestTimeoutMs)
      .then(function (response) {
        if (!response.ok) {
          throw new Error("HTTP " + response.status);
        }
        return response.json();
      })
      .then(function (data) {
        if (!isValidDictionary(data)) {
          throw new Error("Invalid dictionary format");
        }
        cache[langCode] = data;
        writeSessionCache(langCode, data);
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
          setLanguage(lang.code, { persist: true });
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

  function applyTranslations(activeDict, fallbackDict, effectiveLang) {
    currentLang = findLanguage(effectiveLang) ? effectiveLang : I18N_CONFIG.defaultLang;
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
    document.dispatchEvent(
      new CustomEvent("portfolio:langchange", { detail: { lang: currentLang } })
    );
  }

  function setLanguage(langCode, options) {
    var opts = options || {};
    var target = findLanguage(langCode) ? langCode : I18N_CONFIG.defaultLang;
    var activeRequest = (requestSeq += 1);

    if (target === "en") {
      if (opts.persist !== false) {
        safeSetStorage(I18N_CONFIG.storageKey, "en");
      }
      applyTranslations(cache.en, EN_FALLBACK, "en");
      return Promise.resolve("en");
    }

    if (cache[target] && isValidDictionary(cache[target])) {
      if (opts.persist !== false) {
        safeSetStorage(I18N_CONFIG.storageKey, target);
      }
      applyTranslations(cache[target], cache.en, target);
      return Promise.resolve(target);
    }

    var sessionDict = readSessionCache(target);
    if (sessionDict) {
      cache[target] = sessionDict;
      if (opts.persist !== false) {
        safeSetStorage(I18N_CONFIG.storageKey, target);
      }
      applyTranslations(sessionDict, cache.en, target);
      return Promise.resolve(target);
    }

    return fetchDictionary(target).then(function (targetDict) {
      if (activeRequest !== requestSeq) {
        return currentLang;
      }

      if (targetDict && isValidDictionary(targetDict)) {
        if (opts.persist !== false) {
          safeSetStorage(I18N_CONFIG.storageKey, target);
        }
        applyTranslations(targetDict, cache.en, target);
        return target;
      }

      /* Graceful fallback: keep readable English content and sync lang state */
      applyTranslations(cache.en, EN_FALLBACK, "en");
      return "en";
    });
  }

  function init() {
    var saved = safeGetStorage(I18N_CONFIG.storageKey);
    var initial = findLanguage(saved) ? saved : I18N_CONFIG.defaultLang;

    renderLanguageSwitchers();

    if (initial === "en") {
      applyTranslations(cache.en, EN_FALLBACK, "en");
      return;
    }

    var cachedInitial = cache[initial] || readSessionCache(initial);
    if (cachedInitial && isValidDictionary(cachedInitial)) {
      cache[initial] = cachedInitial;
      applyTranslations(cachedInitial, cache.en, initial);
      return;
    }

    /*
     * Keep the static English HTML visible immediately during the first fetch
     * so there is never a blank page, and sync <html lang="en"> until the
     * requested dictionary arrives.
     */
    currentLang = "en";
    document.documentElement.setAttribute("lang", "en");
    updateSwitcherStates();
    setLanguage(initial, { persist: false });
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
