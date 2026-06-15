import { $, createElement } from "../utils/dom.js";
import ProjectModel from "../models/project.model.js";
import enProjects from "../data/en/projects.json";
import arProjects from "../data/ar/projects.json";
import enTranslations from "../data/en/translations.json";
import arTranslations from "../data/ar/translations.json";

const resolveAsset = (path) => `${import.meta.env.BASE_URL}${path}`.replace(/\/+/g, "/");

export class ProjectController {
  constructor() {
    this.wrapper = $("#projects-slider");
    this.track = $("#projects-track");
    this.dotsContainer = $("#projects-dots");
    this.data = { en: enProjects, ar: arProjects };
    this.translations = { en: enTranslations, ar: arTranslations };
    this.currentIndex = 0;
    this.interval = null;
    this.startX = 0;
    this.isDragging = false;
    window.addEventListener("resize", () => this.updateSlider());
  }

  render(lang) {
    if (!this.track) return;
    this.track.innerHTML = "";
    this.dotsContainer.innerHTML = "";
    this.currentIndex = 0;

    const projects = this.data[lang].map((p) => new ProjectModel(p));
    const t = this.translations[lang];

    projects.forEach((project, index) => {
      const slide = createElement("div", "slider-slide");
      slide.innerHTML = `
        <div class="project-card">
          <img src="${resolveAsset(project.image)}" alt="${project.title}" class="project-img" loading="lazy">
          <span class="project-status">${project.status}</span>
          <div class="card-overlay">
            <h3>${project.title}</h3>
            <a href="${project.link || "#"}" class="btn-details">
              ${t.btn_details}
            </a>
          </div>
        </div>
      `;
      this.track.appendChild(slide);


      const dot = createElement("button", "slider-dot");
      dot.setAttribute("aria-label", `Slide ${index + 1}`);
      dot.addEventListener("click", () => this.goToSlide(index));
      this.dotsContainer.appendChild(dot);
    });

    this.initSlider();
  }

  initSlider() {
    this.updateSlider();
    this.startAutoSlide();

    const prevBtn = this.wrapper.parentElement.querySelector(".prev");
    const nextBtn = this.wrapper.parentElement.querySelector(".next");

    if (prevBtn)
      prevBtn.onclick = () => {
        this.prev();
        this.resetAutoSlide();
      };
    if (nextBtn)
      nextBtn.onclick = () => {
        this.next();
        this.resetAutoSlide();
      };

    this.track.addEventListener("pointerdown", (e) => {
      this.isDragging = true;
      this.startX = e.clientX;
      this.track.style.transition = "none";
      this.pauseAutoSlide();
    });

    window.addEventListener("pointerup", (e) => {
      if (!this.isDragging) return;
      this.isDragging = false;
      this.track.style.transition = "transform 0.25s ease-in-out";
      const diff = e.clientX - this.startX;
      const threshold = 50;
      const isRTL = document.documentElement.dir === "rtl";

      if (Math.abs(diff) > threshold) {
        if (diff > 0) isRTL ? this.next() : this.prev();
        else isRTL ? this.prev() : this.next();
      } else {
        this.updateSlider();
      }
      this.startAutoSlide();
    });
  }

  updateSlider() {
    if (!this.track.children.length) return;
    const isRTL = document.documentElement.dir === "rtl";
    const slideWidth = this.track.children[0].offsetWidth;
    const offset = this.currentIndex * slideWidth * (isRTL ? 1 : -1);

    this.track.style.transform = `translateX(${offset}px)`;

    const dots = this.dotsContainer.querySelectorAll(".slider-dot");
    dots.forEach((dot, i) =>
      dot.classList.toggle("active", i === this.currentIndex)
    );
  }

  next() {
    const total = this.track.children.length;
    this.currentIndex = (this.currentIndex + 1) % total;
    this.updateSlider();
  }

  prev() {
    const total = this.track.children.length;
    this.currentIndex = (this.currentIndex - 1 + total) % total;
    this.updateSlider();
  }

  goToSlide(index) {
    this.currentIndex = index;
    this.updateSlider();
    this.resetAutoSlide();
  }

  startAutoSlide() {
    this.interval = setInterval(() => this.next(), 8000);
  }

  pauseAutoSlide() {
    clearInterval(this.interval);
  }

  resetAutoSlide() {
    this.pauseAutoSlide();
    this.startAutoSlide();
  }
}
