// ============================================
// FILE: 01-fundamentals/es6-basics.js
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
// FILE: 01-fundamentals/scope-and-hoisting.js
// ============================================

console.log('\n=== SCOPE & HOISTING ===');

// Block scope (let/const) vs function scope (var)
function scopeExample() {
  var x = 1;
  let y = 2;
  const z = 3;
  
  if (true) {
    var x = 10;  // same variable (function-scoped)
    let y = 20;  // different variable (block-scoped)
    const z = 30; // different variable (block-scoped)
    console.log('Inside block:', { x, y, z }); // 10, 20, 30
  }
  
  console.log('Outside block:', { x, y, z }); // 10, 2, 3
}
scopeExample();

// Hoisting
console.log('var hoisted:', typeof varHoisted); // undefined (hoisted)
// console.log(letNotHoisted); // ReferenceError
var varHoisted = 'I am hoisted';
let letNotHoisted = 'I am not hoisted';


// ============================================
// FILE: 01-fundamentals/type-coercion.js
// ============================================

console.log('\n=== TYPE COERCION ===');

// Falsy values: false, 0, "", null, undefined, NaN
console.log('Falsy checks:');
console.log('  0 ==', Boolean(0));
console.log('  "" ==', Boolean(""));
console.log('  null ==', Boolean(null));
console.log('  undefined ==', Boolean(undefined));

// == vs ===
console.log('Loose equality:');
console.log('  5 == "5":', 5 == "5");    // true (coercion)
console.log('  5 === "5":', 5 === "5");  // false (strict)

// Nullish coalescing (??) vs OR (||)
const val1 = 0 || 'default';        // 'default' (0 is falsy)
const val2 = 0 ?? 'default';        // 0 (only null/undefined trigger ??)
console.log('|| vs ??:', { val1, val2 });

// typeof
console.log('Types:', {
  number: typeof 42,
  string: typeof 'hello',
  boolean: typeof true,
  object: typeof {},
  array: typeof [],  // "object" - use Array.isArray()
  null: typeof null, // "object" - JavaScript quirk!
  undefined: typeof undefined,
  function: typeof (() => {})
});


// ============================================
// FILE: 01-fundamentals/destructuring.js
// ============================================

console.log('\n=== ADVANCED DESTRUCTURING ===');

// Default values
const { x = 10, y = 20 } = { x: 5 };
console.log('With defaults:', { x, y }); // { x: 5, y: 20 }

// Renaming
const { name: userName, age: userAge } = { name: 'Tom', age: 30 };
console.log('Renamed:', { userName, userAge });

// Nested destructuring
const data = {
  user: {
    id: 1,
    profile: { email: 'test@test.com', phone: '123' }
  }
};
const { user: { profile: { email } } } = data;
console.log('Nested email:', email);

// Rest in destructuring
const { a, b, ...rest } = { a: 1, b: 2, c: 3, d: 4 };
console.log('Rest:', rest); // { c: 3, d: 4 }

// Array destructuring with rest
const [first, second, ...others] = [1, 2, 3, 4, 5];
console.log('Array rest:', { first, second, others });

// Swapping variables
let var1 = 1, var2 = 2;
[var1, var2] = [var2, var1];
console.log('Swapped:', { var1, var2 });


// ============================================
// FILE: 02-data-structures/arrays.js
// ============================================

console.log('\n=== ARRAYS ===');

const fruits = ['apple', 'banana', 'orange'];
fruits.push('grape');           // add to end
fruits.unshift('strawberry');   // add to start
const lastFruit = fruits.pop(); // remove from end
console.log('Fruits:', fruits);
console.log('Last fruit removed:', lastFruit);


// ============================================
// FILE: 02-data-structures/objects.js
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
// FILE: 02-data-structures/sets-and-maps.js
// ============================================

console.log('\n=== SETS AND MAPS ===');

// Set - unique values
const uniqueNumbers = new Set([1, 2, 2, 3, 3, 4]);
uniqueNumbers.add(5);
console.log('Set:', [...uniqueNumbers]);
console.log('Has 3:', uniqueNumbers.has(3));

// Map - key-value pairs (any type as key)
const userMap = new Map();
userMap.set('id', 123);
userMap.set('name', 'Bob');
userMap.set({ role: 'admin' }, true);
console.log('Map size:', userMap.size);
console.log('Map get name:', userMap.get('name'));


// ============================================
// FILE: 02-data-structures/immutability.js
// ============================================

console.log('\n=== IMMUTABILITY PATTERNS ===');

// Shallow copy
const original = { a: 1, b: 2, nested: { c: 3 } };
const copy1 = { ...original };
const copy2 = Object.assign({}, original);

// Deep copy (simple objects - no functions/dates)
const deepCopy = JSON.parse(JSON.stringify(original));

// Immutable array updates
const arr = [1, 2, 3, 4, 5];
const added = [...arr, 6];                    // add
const removed = arr.filter(n => n !== 3);     // remove
const updated = arr.map(n => n === 3 ? 10 : n); // update
console.log('Immutable operations:', { original: arr, added, removed, updated });

// Immutable object updates
const user1 = { name: 'Alice', age: 25, city: 'NYC' };
const user2 = { ...user1, age: 26 }; // update age
const user3 = { ...user1, country: 'USA' }; // add property
console.log('User updated:', user2);


// ============================================
// FILE: 03-array-methods/transformation.js
// ============================================

console.log('\n=== ARRAY TRANSFORMATION ===');

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// map - transform each element
const doubled = numbers.map(n => n * 2);
console.log('Doubled:', doubled);

// filter - keep elements that match condition
const evens = numbers.filter(n => n % 2 === 0);
console.log('Even numbers:', evens);

// reduce - accumulate to single value
const total = numbers.reduce((acc, n) => acc + n, 0);
console.log('Sum:', total);


// ============================================
// FILE: 03-array-methods/searching.js
// ============================================

console.log('\n=== ARRAY SEARCHING ===');

const nums = [1, 2, 3, 4, 5];

// find - first element matching condition
const firstEven = nums.find(n => n % 2 === 0);
console.log('First even:', firstEven);

// some - at least one matches
const hasEven = nums.some(n => n % 2 === 0);
console.log('Has even number:', hasEven);

// every - all match
const allPositive = nums.every(n => n > 0);
console.log('All positive:', allPositive);

// includes, indexOf, findIndex
console.log('Includes 3:', nums.includes(3));
console.log('Index of 3:', nums.indexOf(3));
console.log('Find index > 3:', nums.findIndex(n => n > 3));


// ============================================
// FILE: 03-array-methods/manipulation.js
// ============================================

console.log('\n=== ARRAY MANIPULATION ===');

const nums2 = [1, 2, 3, 4, 5];

// slice - extract portion (doesn't mutate)
console.log('Slice(1,3):', nums2.slice(1, 3)); // [2, 3]

// splice - add/remove (MUTATES!)
const nums3 = [...nums2];
nums3.splice(2, 1, 10, 11); // at index 2, remove 1, add 10, 11
console.log('After splice:', nums3);

// sort (MUTATES! - use spread first)
const unsorted = [3, 1, 4, 1, 5, 9];
const sorted = [...unsorted].sort((a, b) => a - b);
console.log('Sorted:', sorted);

// flat and flatMap
const nested2 = [[1, 2], [3, 4], [5]];
console.log('Flat:', nested2.flat());
console.log('FlatMap:', [1, 2, 3].flatMap(n => [n, n * 2]));


// ============================================
// FILE: 03-array-methods/method-chaining.js
// ============================================

console.log('\n=== METHOD CHAINING ===');

const chainNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// forEach - iterate (no return value)
console.log('Logging each number:');
chainNums.slice(0, 3).forEach((n, idx) => console.log(`  [${idx}]: ${n}`));

// Chaining methods
const result = chainNums
  .filter(n => n > 5)
  .map(n => n * 2)
  .reduce((acc, n) => acc + n, 0);
console.log('Filtered > 5, doubled, summed:', result);


// ============================================
// FILE: 04-functions/arrow-functions.js
// ============================================

console.log('\n=== ARROW FUNCTIONS ===');

// Basic arrow functions
const add = (a, b) => a + b;
const square = x => x * x;
const greet = () => 'Hello!';

console.log('Add 2+3:', add(2, 3));
console.log('Square 5:', square(5));
console.log('Greet:', greet());


// ============================================
// FILE: 04-functions/closures.js
// ============================================

console.log('\n=== CLOSURES ===');

// Closure example - private variables
const createCounter = () => {
  let count = 0;
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count
  };
};

const counter = createCounter();
counter.increment();
counter.increment();
console.log('Counter:', counter.getCount());


// ============================================
// FILE: 04-functions/higher-order.js
// ============================================

console.log('\n=== HIGHER-ORDER FUNCTIONS ===');

// Function that returns a function
const multiplier = (factor) => {
  return (number) => number * factor;
};

const double2 = multiplier(2);
const triple = multiplier(3);
console.log('Double 5:', double2(5));
console.log('Triple 5:', triple(5));


// ============================================
// FILE: 04-functions/this-binding.js
// ============================================

console.log('\n=== THIS BINDING ===');

const obj = {
  name: 'Object',
  regularFunc: function() {
    console.log('Regular function this:', this.name);
  },
  arrowFunc: () => {
    console.log('Arrow function this:', this.name); // inherits outer this
  },
  nestedExample: function() {
    console.log('Outer this:', this.name);
    
    // Regular function loses context
    setTimeout(function() {
      console.log('setTimeout regular this:', this.name); // undefined
    }, 0);
    
    // Arrow function preserves context
    setTimeout(() => {
      console.log('setTimeout arrow this:', this.name); // 'Object'
    }, 10);
  }
};

obj.regularFunc();
obj.arrowFunc();
obj.nestedExample();

// bind, call, apply
function greetFunc(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}

const person2 = { name: 'Bob' };
console.log('Call:', greetFunc.call(person2, 'Hello', '!'));
console.log('Apply:', greetFunc.apply(person2, ['Hi', '.']));
const boundGreet = greetFunc.bind(person2, 'Hey');
console.log('Bind:', boundGreet('!!!'));


// ============================================
// FILE: 04-functions/functional-patterns.js
// ============================================

console.log('\n=== FUNCTIONAL PROGRAMMING ===');

// Pure functions (no side effects)
const addPure = (a, b) => a + b;
const squarePure = x => x * x;

// Function composition
const compose = (...fns) => x => fns.reduceRight((acc, fn) => fn(acc), x);
const addThenSquare = compose(squarePure, x => x + 2);
console.log('Composed (5+2)²:', addThenSquare(5)); // 49

// Currying
const curriedAdd = a => b => c => a + b + c;
console.log('Curried:', curriedAdd(1)(2)(3)); // 6

// Partial application
const add3Numbers = (a, b, c) => a + b + c;
const add5 = add3Numbers.bind(null, 5);
console.log('Partial application:', add5(3, 2)); // 10

// Memoization
const memoize = (fn) => {
  const cache = {};
  return (...args) => {
    const key = JSON.stringify(args);
    if (key in cache) return cache[key];
    cache[key] = fn(...args);
    return cache[key];
  };
};

const slowFib = n => n <= 1 ? n : slowFib(n - 1) + slowFib(n - 2);
const fastFib = memoize(slowFib);
console.time('memoized fib');
console.log('Fib(30):', fastFib(30));
console.timeEnd('memoized fib');


// ============================================
// FILE: 05-oop/classes.js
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
// FILE: 05-oop/inheritance.js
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
// FILE: 05-oop/getters-setters.js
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
// FILE: 06-async/promises.js
// ============================================

console.log('\n=== PROMISES ===');

// Promise basics
const fetchData = (delay) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(`Data fetched after ${delay}ms`);
    }, delay);
  });
};

// Using .then()
fetchData(100)
  .then(data => console.log(data))
  .catch(err => console.error(err));


// ============================================
// FILE: 06-async/async-await.js
// ============================================

console.log('\n=== ASYNC/AWAIT ===');

// Using async/await
const getData = async () => {
  try {
    const data = await fetchData(150);
    console.log('Async/await:', data);
  } catch (error) {
    console.error('Error:', error);
  }
};

getData();


// ============================================
// FILE: 06-async/promise-methods.js
// ============================================

console.log('\n=== PROMISE METHODS ===');

// Promise.all - run in parallel
const multipleRequests = async () => {
  const promises = [
    fetchData(50),
    fetchData(100),
    fetchData(75)
  ];
  
  const results = await Promise.all(promises);
  console.log('All results:', results);
};

setTimeout(() => multipleRequests(), 200);


// ============================================
// FILE: 07-error-handling/try-catch.js
// ============================================

console.log('\n=== ERROR HANDLING ===');

// Try-catch-finally
function divide(a, b) {
  try {
    if (b === 0) throw new Error('Cannot divide by zero');
    return a / b;
  } catch (error) {
    console.error('Error caught:', error.message);
    return null;
  } finally {
    console.log('Division operation completed');
  }
}

console.log('10 / 2 =', divide(10, 2));
console.log('10 / 0 =', divide(10, 0));


// ============================================
// FILE: 07-error-handling/custom-errors.js
// ============================================

console.log('\n=== CUSTOM ERRORS ===');

// Custom errors
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

function validateAge(age) {
  if (age < 0) throw new ValidationError('Age cannot be negative');
  if (age > 150) throw new ValidationError('Age seems unrealistic');
  return true;
}

try {
  validateAge(-5);
} catch (error) {
  if (error instanceof ValidationError) {
    console.log('Validation failed:', error.message);
  }
}


// ============================================
// FILE: 08-strings-regex/string-methods.js
// ============================================

console.log('\n=== STRING METHODS ===');

const str = '  Hello World  ';
console.log('Trimmed:', str.trim());
console.log('Uppercase:', str.toUpperCase());
console.log('Split:', str.trim().split(' '));
console.log('Includes "World":', str.includes('World'));
console.log('StartsWith "Hello":', str.trim().startsWith('Hello'));
console.log('Replace:', str.replace('World', 'JavaScript'));

// String interpolation and methods
const name2 = 'alice';
console.log('Capitalize:', name2.charAt(0).toUpperCase() + name2.slice(1));

// padStart/padEnd
const num = '5';
console.log('Padded:', num.padStart(3, '0')); // "005"


// ============================================
// FILE: 08-strings-regex/regex.js
// ============================================

console.log('\n=== REGULAR EXPRESSIONS ===');

const text = 'Contact: john@example.com or jane@test.org';

// test - boolean check
const emailRegex = /\w+@\w+\.\w+/g;
console.log('Has email:', emailRegex.test(text));

// match - find matches
const emails = text.match(/\w+@\w+\.\w+/g);
console.log('Emails found:', emails);

// replace with regex
const masked = text.replace(/\w+@\w+\.\w+/g, '[EMAIL]');
console.log('Masked:', masked);

// Named capture groups
const phoneRegex = /(?<area>\d{3})-(?<number>\d{4})/;
const phoneMatch = '555-1234'.match(phoneRegex);
console.log('Phone groups:', phoneMatch?.groups);


// ============================================
// FILE: 09-utilities/json.js
// ============================================

console.log('\n=== JSON OPERATIONS ===');

const obj2 = { name: 'Alice', age: 30, active: true };
const jsonString = JSON.stringify(obj2);
console.log('Stringified:', jsonString);

const parsed = JSON.parse(jsonString);
console.log('Parsed:', parsed);

// Pretty print JSON
const prettyJson = JSON.stringify(obj2, null, 2);
console.log('Pretty JSON:\n', prettyJson);


// ============================================
// FILE: 09-utilities/timing.js
// ============================================

console.log('\n=== TIMING ===');

// setTimeout
const timeoutId = setTimeout(() => {
  console.log('Timeout executed');
}, 50);

// clearTimeout
// clearTimeout(timeoutId); // uncomment to cancel

// setInterval
let intervalCount = 0;
const intervalId = setInterval(() => {
  console.log('Interval tick:', ++intervalCount);
  if (intervalCount >= 2) clearInterval(intervalId);
}, 30);


// ============================================
// FILE: 09-utilities/performance.js
// ============================================

console.log('\n=== PERFORMANCE ===');

// Performance timing
console.time('operation');
const largeArray = Array.from({ length: 1000000 }, (_, i) => i);
const sumLarge = largeArray.reduce((a, b) => a + b, 0);
console.timeEnd('operation');


// ============================================
// FILE: 09-utilities/common-patterns.js
// ============================================

console.log('\n=== COMMON PATTERNS ===');

// Debounce
function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

// Throttle
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Deep clone (simple)
const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

// Check if object is empty
const isEmpty = obj => Object.keys(obj).length === 0;
console.log('Empty object:', isEmpty({}));
console.log('Non-empty object:', isEmpty({ a: 1 }));

// Generate random ID
const generateId = () => Math.random().toString(36).substr(2, 9);
console.log('Random ID:', generateId());

// Sleep function
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Retry pattern
async function retry(fn, maxAttempts = 3) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxAttempts - 1) throw error;
      console.log(`Attempt ${i + 1} failed, retrying...`);
    }
  }
}


// ============================================
// FILE: 10-exercises/arrays-practice.js
// ============================================

console.log('\n=== ARRAY EXERCISES ===');

// Exercise: Group array of objects by property
const students = [
  { name: 'Alice', grade: 'A' },
  { name: 'Bob', grade: 'B' },
  { name: 'Charlie', grade: 'A' },
  { name: 'David', grade: 'C' }
];

const groupBy = (arr, key) => {
  return arr.reduce((acc, item) => {
    const group = item[key];
    if (!acc[group]) acc[group] = [];
    acc[group].push(item);
    return acc;
  }, {});
};

console.log('Grouped by grade:', groupBy(students, 'grade'));

// Exercise: Flatten nested array
const nested = [1, [2, [3, [4, 5]]], 6];
const flatten = (arr) => arr.flat(Infinity);
console.log('Flattened:', flatten(nested));


// ============================================
// FILE: 10-exercises/objects-practice.js
// ============================================

console.log('\n=== OBJECT EXERCISES ===');

// Exercise: Remove duplicates from array of objects
const items = [
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' },
  { id: 1, name: 'Item 1' }
];

const uniqueById = (arr) => {
  const seen = new Set();
  return arr.filter(item => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
};

console.log('Unique items:', uniqueById(items));