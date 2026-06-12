import { THEME_KEY, LIGHT_THEME, DARK_THEME } from "../utils/constants.js";
import { setStorage, getStorage } from "../utils/storage.js";
import { $ } from "../utils/dom.js";

export class ThemeController {
  constructor() {
    this.currentTheme = getStorage(THEME_KEY, DARK_THEME);
    this.btn = $("#theme-toggle");
    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme);
    if (this.btn) {
      this.btn.addEventListener("click", () => this.toggleTheme());
    }
  }

  toggleTheme() {
    this.currentTheme =
      this.currentTheme === DARK_THEME ? LIGHT_THEME : DARK_THEME;
    setStorage(THEME_KEY, this.currentTheme);
    this.applyTheme(this.currentTheme);
  }

  applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
  }
}
