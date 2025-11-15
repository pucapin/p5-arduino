class Box {
  constructor(x, y, z, angle, scl, speed) {
    this.pos = createVector(x, y, z);
    this.angle = angle;
    this.scl = scl;
    this.speed = speed;
    this.baseColor = { r: 255, g: 255, b: 255 };  // color animado
    this.currentColor = this.baseColor;           // color final que se usará
    this.customColor;
  }

  update() {
    // Oscillating wave motion: sin or cos to vary the z position
    this.pos.z = this.scl * sin(this.angle);
    this.angle += this.speed;
    const r = map(sin(this.angle), -1, 1, 100, 255);
    const g = map(sin(this.angle + 2), -1, 1, 100, 255);
    const b = map(sin(this.angle + 4), -1, 1, 100, 255);

    this.baseColor = { r, g, b };

    // si no hay color custom, usa el base
    if (!this.customColor || this.customColor === "none") {
      this.currentColor = this.baseColor;
    }
    if(this.customColor === "mix") {
      const whiteAnim = map(sin(this.angle), -1, 1, 0, 255)
      this.currentColor = {r: whiteAnim, g: whiteAnim, b: whiteAnim}
    }
    if (this.customColor === "red") {
      const redAnim = map(sin(this.angle), -1, 1, 0, 255);
      this.currentColor = { r: redAnim, g: 0, b: 0 };
    }
    if(this.customColor === "yellow") {
      const yellowAnim = map(sin(this.angle), -1, 1, 255, 0)
      this.currentColor = {r: yellowAnim, g: yellowAnim, b: 0}
    }
  }

  updateSpeed(speed) {
    this.speed = speed;
  }

  updateColor(color) {
    this.customColor = color;
  }

  display() {
    noStroke();
    fill(this.currentColor.r, this.currentColor.g, this.currentColor.b);
    push();
    translate(this.pos.x, this.pos.y, this.pos.z);
    box(size);
    pop();
  }
}