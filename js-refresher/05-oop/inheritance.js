// ============================================

console.log('\n=== INHERITANCE ===');

class AnimalBase {
  constructor(name, species) {
    this.name = name;
    this.species = species;
  }

  speak() {
    return `${this.name} makes a sound`;
  }
}

// Inheritance
class Dog extends AnimalBase {
  constructor(name, breed) {
    super(name, 'Dog');
    this.breed = breed;
  }

  speak() {
    return `${this.name} barks!`;
  }

  fetch() {
    return `${this.name} fetches the ball`;
  }
}

const dog = new Dog('Max', 'Golden Retriever');
console.log(dog.speak());
console.log(dog.fetch());
console.log('Dog info:', { ...dog });


// ============================================
