// ============================================

console.log('\n=== GETTERS AND SETTERS ===');

// Getters and Setters
class Circle {
  constructor(radius) {
    this._radius = radius;
  }

  get radius() {
    return this._radius;
  }

  set radius(value) {
    if (value < 0) throw new Error('Radius cannot be negative');
    this._radius = value;
  }

  get area() {
    return Math.PI * this._radius ** 2;
  }
}

const circle = new Circle(5);
console.log('Circle radius:', circle.radius);
console.log('Circle area:', circle.area.toFixed(2));


// ============================================
