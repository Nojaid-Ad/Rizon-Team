export class Typewriter {
  constructor() {
    this.element = document.getElementById("typewriter");
    this.words = [];
    this.wordIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
    this.timer = null;
  }

  setWords(words) {
    this.words = words;
    this.wordIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
    clearTimeout(this.timer);

    if (this.element && this.words.length > 0) {
      this.element.textContent = "";
      this.type();
    }
  }

  type() {
    if (!this.element || !this.words.length) return;
    const current = this.words[this.wordIndex];

    if (this.isDeleting) {
      this.charIndex--;
    } else {
      this.charIndex++;
    }

    this.element.textContent = current.substring(0, this.charIndex);

    let typeSpeed = this.isDeleting ? 40 : 80;

    if (!this.isDeleting && this.charIndex === current.length) {
      typeSpeed = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.wordIndex = (this.wordIndex + 1) % this.words.length;
      typeSpeed = 400;
    }

    this.timer = setTimeout(() => this.type(), typeSpeed);
  }
}
