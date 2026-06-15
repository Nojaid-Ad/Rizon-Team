export class InteractiveGrid {
  constructor() {
    this.canvas = document.getElementById("interactive-grid");
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");
    this.snakePath = [];
    this.maxLength = 15;
    this.mouseX = -1000;
    this.mouseY = -1000;
    this.gridSize = 60;
    this.init();
  }

  init() {
    this.resize();
    window.addEventListener("resize", () => this.resize());
    window.addEventListener("mousemove", (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouseX = e.clientX - rect.left;
      this.mouseY = e.clientY - rect.top;
      const cx = Math.floor(this.mouseX / this.gridSize) * this.gridSize;
      const cy = Math.floor(this.mouseY / this.gridSize) * this.gridSize;

      if (
        this.snakePath.length === 0 ||
        this.snakePath[this.snakePath.length - 1].x !== cx ||
        this.snakePath[this.snakePath.length - 1].y !== cy
      ) {
        this.snakePath.push({ x: cx, y: cy, alpha: 1.0 });
        if (this.snakePath.length > this.maxLength) {
          this.snakePath.shift();
        }
      }
    });
    this.animate();
  }

  resize() {
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = window.innerHeight * dpr;
    this.canvas.style.width = `${window.innerWidth}px`;
    this.canvas.style.height = `${window.innerHeight}px`;
    this.ctx.scale(dpr, dpr);
    this.gridSize = window.innerWidth < 768 ? 40 : 60;
  }

  animate() {
    if (!this.canvas) return;
    this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const isDark =
      document.documentElement.getAttribute("data-theme") === "dark";
    const primaryHex =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--primary")
        .trim() || "#59C64A";
    const lineColor = isDark
      ? "rgba(255, 255, 255, 0.04)"
      : "rgba(89, 198, 74, 0.15)";

    this.ctx.strokeStyle = lineColor;
    this.ctx.lineWidth = 1;
    this.ctx.beginPath();
    for (let x = 0; x <= window.innerWidth; x += this.gridSize) {
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, window.innerHeight);
    }
    for (let y = 0; y <= window.innerHeight; y += this.gridSize) {
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(window.innerWidth, y);
    }
    this.ctx.stroke();

    const staticGrad = this.ctx.createRadialGradient(
      window.innerWidth,
      0,
      0,
      window.innerWidth,
      0,
      500
    );
    staticGrad.addColorStop(
      0,
      isDark ? "rgba(89, 198, 74, 0.15)" : "rgba(89, 198, 74, 0.2)"
    );
    staticGrad.addColorStop(1, "transparent");
    this.ctx.fillStyle = staticGrad;
    this.ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

    if (this.mouseX > 0 && this.mouseY > 0) {
      const radGrad = this.ctx.createRadialGradient(
        this.mouseX,
        this.mouseY,
        0,
        this.mouseX,
        this.mouseY,
        200
      );
      radGrad.addColorStop(
        0,
        isDark ? "rgba(89, 198, 74, 0.25)" : "rgba(89, 198, 74, 0.3)"
      );
      radGrad.addColorStop(1, "transparent");
      this.ctx.fillStyle = radGrad;
      this.ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    }

    for (let i = 0; i < this.snakePath.length; i++) {
      let cell = this.snakePath[i];
      cell.alpha -= 0.02;
      if (cell.alpha > 0) {
        const sizeOffset = this.gridSize * 0.1;
        const rectSize = this.gridSize - sizeOffset * 2;
        this.ctx.fillStyle = primaryHex;
        this.ctx.globalAlpha = cell.alpha * (isDark ? 0.6 : 0.4);
        this.ctx.beginPath();
        this.ctx.roundRect(
          cell.x + sizeOffset,
          cell.y + sizeOffset,
          rectSize,
          rectSize,
          6
        );
        this.ctx.fill();
      }
    }
    this.snakePath = this.snakePath.filter((cell) => cell.alpha > 0);
    this.ctx.globalAlpha = 1;
    requestAnimationFrame(() => this.animate());
  }
}
