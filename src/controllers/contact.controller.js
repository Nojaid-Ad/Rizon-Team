import { $, createElement } from "../utils/dom.js";
import ContactModel from "../models/contact.model.js";
import enContact from "../data/en/contact.json";
import arContact from "../data/ar/contact.json";

export class ContactController {
  constructor() {
    this.heroContainer = $("#hero-social-container");
    this.footerContainer = $("#footer-social-container");
    this.data = { en: enContact, ar: arContact };
  }

  render(lang) {
    const contacts = this.data[lang].map((c) => new ContactModel(c));
    this.renderSection(this.heroContainer, contacts, "social-btn glass-btn");
    this.renderSection(
      this.footerContainer,
      contacts,
      "social-btn-small glass-btn"
    );
  }

  renderSection(container, contacts, className) {
    if (!container) return;
    container.innerHTML = "";
    contacts.forEach((contact) => {
      const btn = createElement("a", className);
      btn.href = contact.url;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
      btn.innerHTML = `<span class="icon-wrap">${contact.icon}</span> <span class="label-wrap">${contact.label}</span>`;
      container.appendChild(btn);
    });
  }
}
