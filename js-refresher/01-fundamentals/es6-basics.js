// ============================================

console.log('\n=== ES6+ BASICS ===');

// Destructuring
const user = { name: 'Alice', age: 30, city: 'NYC' };
const { name, age } = user;
console.log(`${name} is ${age} years old`);

// Array destructuring
const colors = ['red', 'green', 'blue'];
const [primary, secondary] = colors;
console.log(`Primary: ${primary}, Secondary: ${secondary}`);

// Spread operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log('Combined:', combined);

// Rest parameters
const sum = (...numbers) => numbers.reduce((acc, n) => acc + n, 0);
console.log('Sum of 1,2,3,4,5:', sum(1, 2, 3, 4, 5));

// Template literals
const greeting = `Hello ${name}, you are ${age} years old`;
console.log(greeting);

// Arrow functions and implicit return
const double = x => x * 2;
const multiply = (a, b) => a * b;
console.log('Double 5:', double(5));

// Optional chaining
const userData = { profile: { email: 'test@test.com' } };
console.log('Email:', userData?.profile?.email);
console.log('Phone:', userData?.profile?.phone ?? 'Not provided');


// ============================================
