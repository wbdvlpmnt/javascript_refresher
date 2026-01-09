// ============================================

console.log('\n=== OBJECTS ===');

const person = {
  firstName: 'John',
  lastName: 'Doe',
  age: 25,
  greet() {
    return `Hi, I'm ${this.firstName}`;
  }
};
console.log(person.greet());

// Object methods
const keys = Object.keys(person);
const values = Object.values(person);
const entries = Object.entries(person);
console.log('Keys:', keys);
console.log('Entries:', entries.slice(0, 2));


// ============================================
