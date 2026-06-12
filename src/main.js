import "./styles/themes.css";
import "./styles/typography.css";
import "./styles/core.css";
import "./styles/layout.css";
import "./styles/navbar.css";
import "./styles/hero.css";
import "./styles/projects.css";
import "./styles/contact.css";
import "./styles/footer.css";
import "./styles/scroll-to-top.css";

import { LanguageController } from "./controllers/language.controller.js";
import { ThemeController } from "./controllers/theme.controller.js";
import { NavbarController } from "./controllers/navbar.controller.js";
import { ProjectController } from "./controllers/project.controller.js";
import { EventController } from "./controllers/event.controller.js";
import { ContactController } from "./controllers/contact.controller.js";

import HeaderScrollEffect from "./effects/header-scroll.js";
import { InteractiveGrid } from "./effects/interactive-grid.js";
import { initScrollReveal } from "./effects/scroll-reveal.js";
import { Typewriter } from "./effects/typewriter.js";
import ScrollToTopEffect from "./effects/scroll-to-top.js";

document.addEventListener("DOMContentLoaded", () => {
  // Prevent browser from auto-scrolling to hash on reload which causes focus issues
  if (window.location.hash) {
    setTimeout(() => window.scrollTo(0, 0), 1);
  }

  new ThemeController();
  new NavbarController();

  const projectCtrl = new ProjectController();
  const eventCtrl = new EventController();
  const contactCtrl = new ContactController();
  const typewriter = new Typewriter();

  const onLanguageChange = (lang, translations) => {
    projectCtrl.render(lang);
    eventCtrl.render(lang);
    contactCtrl.render(lang);
    typewriter.setWords(translations.typewriter_words);
  };

  new LanguageController([onLanguageChange]);

  new HeaderScrollEffect();
  new InteractiveGrid();
  new ScrollToTopEffect();
  initScrollReveal();
});
