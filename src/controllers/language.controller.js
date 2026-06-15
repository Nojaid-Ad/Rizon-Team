import { LANG_KEY, LANG_AR, LANG_EN } from "../utils/constants.js";
import { setStorage, getStorage } from "../utils/storage.js";
import { $, $$ } from "../utils/dom.js";
import enTranslations from "../data/en/translations.json";
import arTranslations from "../data/ar/translations.json";

export class LanguageController {
  constructor(renderCallbacks) {
    this.currentLang = getStorage(LANG_KEY, LANG_EN);
    this.btn = $("#lang-toggle");
    this.sponsorsContainer = $("#sponsors-container");
    this.renderCallbacks = renderCallbacks;
    this.translations = { en: enTranslations, ar: arTranslations };
    this.init();
  }

  init() {
    this.applyLanguage(this.currentLang);
    if (this.btn) {
      this.btn.addEventListener("click", () => this.toggleLanguage());
    }
  }

  toggleLanguage() {
    this.currentLang = this.currentLang === LANG_EN ? LANG_AR : LANG_EN;
    setStorage(LANG_KEY, this.currentLang);
    this.applyLanguage(this.currentLang);
  }

  applyLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === LANG_AR ? "rtl" : "ltr";

    if (this.btn) {
      this.btn.textContent = lang === LANG_EN ? "AR" : "EN";
    }

    const t = this.translations[lang];
    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key] && key !== "sponsors") el.textContent = t[key];
    });

    if (this.sponsorsContainer && Array.isArray(t["sponsors"])) {
      this.sponsorsContainer.innerHTML = t["sponsors"]
        .map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="sponsor-link">${s.name}</a>`)
        .join("");
    }

    this.renderCallbacks.forEach((cb) => cb(lang, t));
  }
}
