export class Beam {
  constructor(length) {
    this.length = length;
    this.loads = [];
    this.support = "fixed";
  }

  addPointLoad(position, magnitude) {

    // 🔥 WARNING ONLY (not blocking)
    if (position < 0 || position > this.length) {
      console.warn("Load outside beam — still added for visualization");
    }

    this.loads.push({
      type: "point",
      position,
      magnitude
    });
  }

  getLoads() {
    return this.loads;
  }
}