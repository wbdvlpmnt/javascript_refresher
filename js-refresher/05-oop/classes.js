// ============================================

console.log('\n=== OOP - CLASSES ===');

// ES6 Class
class Animal {
  constructor(name, species) {
    this.name = name;
    this.species = species;
  }

  speak() {
    return `${this.name} makes a sound`;
  }

  // Static method
  static info() {
    return 'Animals are living creatures';
  }
}

const cat = new Animal('Whiskers', 'Cat');
console.log(cat.speak());
console.log('Static method:', Animal.info());


// ============================================
