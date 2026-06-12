import { $ } from "../utils/dom.js";

export class NavbarController {
  constructor() {
    this.toggle = $(".mobile-menu-toggle");
    this.nav = $(".nav-links");
    this.init();
  }

  init() {
    if (!this.toggle || !this.nav) return;
    this.toggle.addEventListener("click", () => {
      this.nav.classList.toggle("active");
      this.toggle.classList.toggle("open");
    });
    this.nav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        this.nav.classList.remove("active");
        this.toggle.classList.remove("open");
      }
    });
  }
}
