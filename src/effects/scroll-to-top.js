import { $ } from "../utils/dom.js";

export default class ScrollToTopEffect {
  constructor() {
    this.btn = $("#scroll-to-top");
    this.init();
  }

  init() {
    if (!this.btn) return;
    window.addEventListener("scroll", () => {
      if (window.scrollY > 500) {
        this.btn.classList.add("visible");
      } else {
        this.btn.classList.remove("visible");
      }
    });

    this.btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}
