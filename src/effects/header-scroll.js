import { $ } from "../utils/dom.js";

export default class HeaderScrollEffect {
  constructor() {
    this.header = $("#navbar");
    this.lastScrollY = window.scrollY;
    this.init();
  }

  init() {
    if (!this.header) return;
    window.addEventListener("scroll", () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > this.lastScrollY && currentScrollY > 100) {
        this.header.classList.add("hidden");
      } else {
        this.header.classList.remove("hidden");
      }
      this.lastScrollY = currentScrollY;
    });
  }
}
