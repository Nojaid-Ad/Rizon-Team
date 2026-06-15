import { $, createElement } from "../utils/dom.js";
import EventModel from "../models/event.model.js";
import enEvents from "../data/en/events.json";
import arEvents from "../data/ar/events.json";
import enTranslations from "../data/en/translations.json";
import arTranslations from "../data/ar/translations.json";

const resolveAsset = (path) => `${import.meta.env.BASE_URL}${path}`.replace(/\/+/g, "/");

export class EventController {
  constructor() {
    this.wrapper = $("#events-slider");
    this.track = $("#events-track");
    this.dotsContainer = $("#events-dots");
    this.data = { en: enEvents, ar: arEvents };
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

    const events = this.data[lang].map((e) => new EventModel(e));
    const t = this.translations[lang];

    events.forEach((event, index) => {
      const slide = createElement("div", "slider-slide");
      slide.innerHTML = `
        <div class="event-card">
          <img src="${resolveAsset(event.image)}" alt="${event.title}" class="event-img" loading="lazy">
          <span class="event-category">${event.category}</span>
          <div class="card-overlay">
            <h3>${event.title}</h3>
            <div class="event-meta-wrapper">
              <span class="event-meta">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                ${event.date}
              </span>
              <span class="event-meta">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                ${event.location}
              </span>
            </div>
            <a href="${event.link || "#"}" target="_blank" rel="noopener noreferrer" class="btn-details">${t.btn_details}</a>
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
