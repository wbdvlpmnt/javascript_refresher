    # JavaScript Refresher Guide

A comprehensive review of modern JavaScript concepts with practical examples.

---

## 1. ES6+ Basics

### Destructuring

Extract values from objects and arrays into variables.

```javascript
// Object destructuring
const user = { name: "Alice", age: 30, city: "NYC" };
const { name, age } = user;
console.log(`${name} is ${age} years old`);

// Array destructuring
const colors = ["red", "green", "blue"];
const [primary, secondary] = colors;
```

**Key point**: Only extracts what you need, leaving original intact.

### Spread Operator (...)

Expands arrays/objects into individual elements. Use for combining or copying.

```javascript
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2]; // [1, 2, 3, 4, 5, 6]

const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 }; // { a: 1, b: 2, c: 3 }
```

### Rest Parameters (...)

Collects remaining arguments into an array. Opposite of spread.

```javascript
const sum = (...numbers) => numbers.reduce((acc, n) => acc + n, 0);
sum(1, 2, 3, 4, 5); // 15
```

### Template Literals

String interpolation with backticks. Supports multi-line and expressions.

```javascript
const name = "Alice";
const greeting = `Hello ${name}, you are ${age} years old`;
```

### Arrow Functions

Concise syntax for functions. Implicit return for single expressions.

```javascript
const double = (x) => x * 2;
const multiply = (a, b) => a * b;
```

**Important**: Arrow functions don't bind their own `this` (more on this later).

### Optional Chaining (?.)

Safely access nested properties without errors if undefined/null.

```javascript
const user = { profile: { email: "test@test.com" } };
console.log(user?.profile?.email); // 'test@test.com'
console.log(user?.profile?.phone); // undefined (no error!)
```

### Nullish Coalescing (??)

Returns right side only if left is null/undefined (not falsy values like 0 or "").

```javascript
const value = 0 ?? "default"; // 0 (not 'default')
const value2 = null ?? "default"; // 'default'
```

---

## 2. Array Methods

Core methods for transforming and querying arrays. Most return new arrays (immutable).

### map()

Transform each element. Returns new array of same length.

```javascript
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map((n) => n * 2); // [2, 4, 6, 8, 10]
```

### filter()

Keep elements that pass a test. Returns new array (potentially shorter).

```javascript
const evens = numbers.filter((n) => n % 2 === 0); // [2, 4]
```

### reduce()

Accumulate array into single value. Most powerful but complex.

```javascript
const total = numbers.reduce((acc, n) => acc + n, 0); // 15
// acc = accumulator, n = current value, 0 = initial value
```

### find()

Returns first element matching condition (or undefined).

```javascript
const firstEven = numbers.find((n) => n % 2 === 0); // 2
```

### some() / every()

Boolean checks across array.

```javascript
const hasEven = numbers.some((n) => n % 2 === 0); // true (at least one)
const allPositive = numbers.every((n) => n > 0); // true (all match)
```

### forEach()

Iterate with side effects. Returns undefined (not chainable).

```javascript
numbers.forEach((n, idx) => console.log(`[${idx}]: ${n}`));
```

### Method Chaining

Combine methods for complex operations.

```javascript
const result = numbers
  .filter((n) => n > 2) // [3, 4, 5]
  .map((n) => n * 2) // [6, 8, 10]
  .reduce((acc, n) => acc + n, 0); // 24
```

---

## 3. More Array Methods

### slice() vs splice()

**slice**: Extract portion without mutating (returns new array).
**splice**: Add/remove elements (MUTATES original).

```javascript
const arr = [1, 2, 3, 4, 5];
arr.slice(1, 3); // [2, 3] - original unchanged
arr.splice(2, 1, 10); // removes 3, adds 10 - MUTATES arr
```

### sort()

Sorts in place (MUTATES). Use spread to avoid mutation.

```javascript
const unsorted = [3, 1, 4, 1, 5];
const sorted = [...unsorted].sort((a, b) => a - b); // [1, 1, 3, 4, 5]
// Without (a, b) => a - b, sorts as strings!
```

### includes() / indexOf() / findIndex()

Search for values or indices.

```javascript
arr.includes(3); // true/false
arr.indexOf(3); // index or -1
arr.findIndex((n) => n > 3); // first index matching condition
```

### flat() / flatMap()

Flatten nested arrays.

```javascript
[
  [1, 2],
  [3, 4],
].flat(); // [1, 2, 3, 4]
[1, 2].flatMap((n) => [n, n * 2]); // [1, 2, 2, 4]
```

### push() / pop() / shift() / unshift()

Add/remove from ends (all MUTATE).

```javascript
arr.push(6); // add to end
arr.pop(); // remove from end
arr.unshift(0); // add to start
arr.shift(); // remove from start
```

---

## 4. Data Structures

### Objects

Key-value pairs. Keys are strings (or symbols).

```javascript
const person = {
  firstName: "John",
  lastName: "Doe",
  greet() {
    return `Hi, I'm ${this.firstName}`;
  },
};

// Object methods
Object.keys(person); // ['firstName', 'lastName', 'greet']
Object.values(person); // ['John', 'Doe', [Function]]
Object.entries(person); // [['firstName', 'John'], ...]
```

### Set

Collection of unique values. Useful for deduplication.

```javascript
const set = new Set([1, 2, 2, 3, 3, 4]); // Set {1, 2, 3, 4}
set.add(5);
set.has(3); // true
set.delete(2);
[...set]; // Convert back to array
```

### Map

Key-value pairs where keys can be any type (not just strings).

```javascript
const map = new Map();
map.set("name", "Bob");
map.set(123, "number key");
map.set({ id: 1 }, "object key");

map.get("name"); // 'Bob'
map.size; // 3
map.has("name"); // true
```

**When to use Map vs Object**: Use Map when keys aren't strings, or when you need to iterate in insertion order.

---

## 5. Object-Oriented Programming

### Classes

Blueprint for creating objects with shared behavior.

```javascript
class Animal {
  constructor(name, species) {
    this.name = name;
    this.species = species;
  }

  speak() {
    return `${this.name} makes a sound`;
  }

  static info() {
    return "Animals are living creatures";
  }
}

const cat = new Animal("Whiskers", "Cat");
Animal.info(); // Call static method on class, not instance
```

### Inheritance

Create specialized classes from general ones using `extends`.

```javascript
class Dog extends Animal {
  constructor(name, breed) {
    super(name, "Dog"); // Must call parent constructor
    this.breed = breed;
  }

  speak() {
    return `${this.name} barks!`; // Override parent method
  }

  fetch() {
    return `${this.name} fetches the ball`;
  }
}
```

### Getters and Setters

Computed properties and validation on assignment.

```javascript
class Circle {
  constructor(radius) {
    this._radius = radius; // Convention: _ for "private"
  }

  get radius() {
    return this._radius;
  }

  set radius(value) {
    if (value < 0) throw new Error("Radius cannot be negative");
    this._radius = value;
  }

  get area() {
    return Math.PI * this._radius ** 2;
  }
}

const circle = new Circle(5);
console.log(circle.area); // Use like property, not method
circle.radius = 10; // Triggers setter validation
```

---

## 6. Async/Promises

JavaScript is single-threaded but handles async operations via Promises.

### Promises

Represents eventual completion (or failure) of async operation.

```javascript
const fetchData = (delay) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(`Data fetched after ${delay}ms`);
    }, delay);
  });
};

// Using .then()
fetchData(100)
  .then((data) => console.log(data))
  .catch((err) => console.error(err));
```

**States**: pending → fulfilled (resolve) or rejected (reject)

### Async/Await

Syntactic sugar for Promises. Makes async code look synchronous.

```javascript
const getData = async () => {
  try {
    const data = await fetchData(150);
    console.log(data);
  } catch (error) {
    console.error("Error:", error);
  }
};
```

**Key point**: `await` pauses execution until Promise settles. Only works inside `async` functions.

### Promise.all()

Run multiple Promises in parallel, wait for all to complete.

```javascript
const promises = [fetchData(50), fetchData(100), fetchData(75)];

const results = await Promise.all(promises);
// Waits for all three, fails if any reject
```

**Also useful**: `Promise.race()`, `Promise.allSettled()`, `Promise.any()`

---

## 7. Higher-Order Functions & Closures

### Higher-Order Functions

Functions that take or return other functions.

```javascript
const multiplier = (factor) => {
  return (number) => number * factor;
};

const double = multiplier(2);
const triple = multiplier(3);
double(5); // 10
```

### Closures

Function remembers variables from its creation scope, even after outer function returns.

```javascript
const createCounter = () => {
  let count = 0; // Private variable
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count,
  };
};

const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
// No way to access 'count' directly!
```

**Use cases**: Private variables, factory functions, callbacks with state.

---

## 8. Scope & Hoisting

### Block Scope (let/const) vs Function Scope (var)

```javascript
function scopeExample() {
  var x = 1;
  let y = 2;

  if (true) {
    var x = 10; // Overwrites outer x (function-scoped)
    let y = 20; // New y (block-scoped)
    console.log(x, y); // 10, 20
  }

  console.log(x, y); // 10, 2
}
```

**Rule of thumb**: Always use `let`/`const`, never `var`.

### Hoisting

Declarations are moved to top of scope during compilation.

```javascript
console.log(varHoisted); // undefined (declared but not initialized)
// console.log(letNotHoisted);  // ReferenceError!

var varHoisted = "I am hoisted";
let letNotHoisted = "I am not hoisted";
```

**Key point**: `var` declarations hoisted, `let`/`const` in "temporal dead zone" until declaration.

---

## 9. Error Handling

### Try-Catch-Finally

```javascript
function divide(a, b) {
  try {
    if (b === 0) throw new Error("Cannot divide by zero");
    return a / b;
  } catch (error) {
    console.error("Error:", error.message);
    return null;
  } finally {
    console.log("Always runs, even if return in try/catch");
  }
}
```

**Finally**: Executes regardless of success/failure. Good for cleanup.

### Custom Errors

Extend Error class for specific error types.

```javascript
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

try {
  throw new ValidationError("Invalid input");
} catch (error) {
  if (error instanceof ValidationError) {
    // Handle validation errors specifically
  }
}
```

---

## 10. Immutability Patterns

Avoid mutating original data. Create new copies instead.

### Object Copying

```javascript
// Shallow copy (nested objects still referenced)
const original = { a: 1, b: { c: 2 } };
const copy1 = { ...original };
const copy2 = Object.assign({}, original);

// Deep copy (simple - no functions/dates/etc)
const deepCopy = JSON.parse(JSON.stringify(original));
```

### Immutable Array Operations

```javascript
const arr = [1, 2, 3, 4, 5];

// Add
const added = [...arr, 6];

// Remove
const removed = arr.filter((n) => n !== 3);

// Update
const updated = arr.map((n) => (n === 3 ? 10 : n));
```

### Immutable Object Operations

```javascript
const user = { name: "Alice", age: 25 };

// Update property
const olderUser = { ...user, age: 26 };

// Add property
const userWithCity = { ...user, city: "NYC" };

// Remove property (using destructuring)
const { age, ...withoutAge } = user;
```

---

## 11. String Methods

```javascript
const str = "  Hello World  ";

str.trim(); // 'Hello World'
str.toUpperCase(); // '  HELLO WORLD  '
str.toLowerCase(); // '  hello world  '
str.split(" "); // ['', '', 'Hello', 'World', '', '']
str.includes("World"); // true
str.startsWith("  Hello"); // true
str.endsWith("World  "); // true
str.replace("World", "JS"); // '  Hello JS  '
str.slice(2, 7); // 'Hello'

// Padding
"5".padStart(3, "0"); // '005'
"5".padEnd(3, "0"); // '500'
```

---

## 12. Type Coercion & Comparison

### Falsy Values

Only 6 falsy values in JavaScript: `false`, `0`, `""`, `null`, `undefined`, `NaN`

```javascript
if (0) {
} // false
if ("") {
} // false
if (null) {
} // false
if (undefined) {
} // false
if ([]) {
} // TRUE! Empty array is truthy
if ({}) {
} // TRUE! Empty object is truthy
```

### == vs ===

**==** (loose equality): Performs type coercion
**===** (strict equality): No coercion, types must match

```javascript
5 == "5"; // true (coerces string to number)
5 === "5"; // false (different types)

null == undefined; // true (special case)
null === undefined; // false
```

**Rule**: Always use `===` unless you specifically need coercion.

### typeof Operator

```javascript
typeof 42; // 'number'
typeof "hello"; // 'string'
typeof true; // 'boolean'
typeof undefined; // 'undefined'
typeof {}; // 'object'
typeof []; // 'object' (quirk! use Array.isArray())
typeof null; // 'object' (famous JavaScript bug)
typeof (() => {}); // 'function'
```

---

## 13. This Binding

`this` refers to execution context. Most confusing part of JS coming from Python.

### Regular vs Arrow Functions

```javascript
const obj = {
  name: "Object",
  regularFunc: function () {
    console.log(this.name); // 'Object'
  },
  arrowFunc: () => {
    console.log(this.name); // undefined (inherits outer 'this')
  },
};
```

**Key difference**: Arrow functions don't bind their own `this`. They inherit from enclosing scope.

### Common Gotcha

```javascript
const obj = {
  name: "Object",
  delayedLog: function () {
    setTimeout(function () {
      console.log(this.name); // undefined! (this is global)
    }, 100);

    setTimeout(() => {
      console.log(this.name); // 'Object' (arrow preserves this)
    }, 100);
  },
};
```

### Bind, Call, Apply

Manually set `this` context.

```javascript
function greet(greeting) {
  return `${greeting}, ${this.name}`;
}

const person = { name: "Bob" };

greet.call(person, "Hello"); // 'Hello, Bob'
greet.apply(person, ["Hi"]); // 'Hi, Bob'
const bound = greet.bind(person);
bound("Hey"); // 'Hey, Bob'
```

**Difference**: `call` takes args separately, `apply` takes array, `bind` returns new function.

---

## 14. Advanced Destructuring

### Default Values

```javascript
const { x = 10, y = 20 } = { x: 5 };
console.log(x, y); // 5, 20
```

### Renaming Variables

```javascript
const { name: userName, age: userAge } = { name: "Tom", age: 30 };
console.log(userName); // 'Tom'
```

### Nested Destructuring

```javascript
const data = {
  user: {
    profile: { email: "test@test.com" },
  },
};

const {
  user: {
    profile: { email },
  },
} = data;
console.log(email); // 'test@test.com'
```

### Rest in Destructuring

```javascript
const { a, b, ...rest } = { a: 1, b: 2, c: 3, d: 4 };
console.log(rest); // { c: 3, d: 4 }

const [first, second, ...others] = [1, 2, 3, 4, 5];
console.log(others); // [3, 4, 5]
```

### Variable Swapping

```javascript
let x = 1,
  y = 2;
[x, y] = [y, x]; // x = 2, y = 1
```

---

## 15. Regular Expressions

Pattern matching for strings.

```javascript
const text = "Contact: john@example.com or jane@test.org";

// Test if pattern exists
const emailRegex = /\w+@\w+\.\w+/;
emailRegex.test(text); // true

// Find all matches (g flag for global)
const emails = text.match(/\w+@\w+\.\w+/g);
// ['john@example.com', 'jane@test.org']

// Replace matches
const masked = text.replace(/\w+@\w+\.\w+/g, "[EMAIL]");

// Named capture groups
const phoneRegex = /(?<area>\d{3})-(?<number>\d{4})/;
const match = "555-1234".match(phoneRegex);
console.log(match.groups); // { area: '555', number: '1234' }
```

**Common patterns**:

- `\d` digit, `\w` word character, `\s` whitespace
- `+` one or more, `*` zero or more, `?` optional
- `^` start, `$` end

---

## 16. JSON Operations

JavaScript Object Notation - data interchange format.

```javascript
const obj = { name: "Alice", age: 30, active: true };

// Object → String
const jsonString = JSON.stringify(obj);
// '{"name":"Alice","age":30,"active":true}'

// String → Object
const parsed = JSON.parse(jsonString);

// Pretty print (2 spaces indent)
const pretty = JSON.stringify(obj, null, 2);
```

**Important**: JSON only supports primitives, arrays, and plain objects. No functions, dates, undefined, etc.

---

## 17. Timing & Performance

### setTimeout / setInterval

```javascript
// Run once after delay
const timeoutId = setTimeout(() => {
  console.log("Runs after 1 second");
}, 1000);

clearTimeout(timeoutId); // Cancel before it runs

// Run repeatedly
const intervalId = setInterval(() => {
  console.log("Runs every second");
}, 1000);

clearInterval(intervalId); // Stop the interval
```

### Performance Timing

```javascript
console.time("operation");
// ... expensive operation ...
console.timeEnd("operation"); // Logs elapsed time
```

---

## 18. Functional Programming Patterns

### Function Composition

Combine simple functions into complex ones.

```javascript
const compose =
  (...fns) =>
  (x) =>
    fns.reduceRight((acc, fn) => fn(acc), x);

const add2 = (x) => x + 2;
const square = (x) => x * x;
const addThenSquare = compose(square, add2);

addThenSquare(5); // (5 + 2)² = 49
```

### Currying

Transform function with multiple args into sequence of functions.

```javascript
const curriedAdd = (a) => (b) => (c) => a + b + c;
curriedAdd(1)(2)(3); // 6

// Useful for partial application
const add5 = curriedAdd(5);
const add5and3 = add5(3);
add5and3(2); // 10
```

### Memoization

Cache function results for performance.

```javascript
const memoize = (fn) => {
  const cache = {};
  return (...args) => {
    const key = JSON.stringify(args);
    if (key in cache) return cache[key];
    cache[key] = fn(...args);
    return cache[key];
  };
};

const slowFib = (n) => (n <= 1 ? n : slowFib(n - 1) + slowFib(n - 2));
const fastFib = memoize(slowFib);
```

---

## 19. Common Utility Patterns

### Debounce

Delay execution until after user stops triggering.

```javascript
function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

// Usage: wait 300ms after user stops typing
const handleSearch = debounce(searchAPI, 300);
```

### Throttle

Limit execution to once per time period.

```javascript
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Usage: only fire once per 100ms during scroll
const handleScroll = throttle(updatePosition, 100);
```

### Retry Pattern

Attempt operation multiple times on failure.

```javascript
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
```

### Sleep Function

Async delay utility.

```javascript
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Usage
await sleep(1000); // Wait 1 second
```

---

## 20. Practical Exercises

### Group Array of Objects

```javascript
const students = [
  { name: "Alice", grade: "A" },
  { name: "Bob", grade: "B" },
  { name: "Charlie", grade: "A" },
];

const groupBy = (arr, key) => {
  return arr.reduce((acc, item) => {
    const group = item[key];
    if (!acc[group]) acc[group] = [];
    acc[group].push(item);
    return acc;
  }, {});
};

groupBy(students, "grade");
// { A: [{Alice}, {Charlie}], B: [{Bob}] }
```

### Flatten Nested Array

```javascript
const nested = [1, [2, [3, [4, 5]]], 6];
const flatten = (arr) => arr.flat(Infinity);
// [1, 2, 3, 4, 5, 6]
```

### Remove Duplicates from Array of Objects

```javascript
const items = [
  { id: 1, name: "Item 1" },
  { id: 2, name: "Item 2" },
  { id: 1, name: "Item 1" },
];

const uniqueById = (arr) => {
  const seen = new Set();
  return arr.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
};
```

---

## Quick Reference: Key Differences from Python

| Concept       | Python                   | JavaScript                        |
| ------------- | ------------------------ | --------------------------------- |
| Equality      | `==`                     | `===` (strict), `==` (loose)      |
| Self/This     | `self` (explicit)        | `this` (context-dependent)        |
| Arrays        | Lists (mutable)          | Arrays (prefer immutable methods) |
| Truthiness    | Empty list/dict is False | Empty array/object is True        |
| Async         | `async`/`await`          | Promises + `async`/`await`        |
| String concat | `f"{x}"`                 | `` `${x}` `` (template literals)  |
| Scope         | Function/global          | Function/block/global             |
| Private vars  | `_variable` convention   | Closures or `#` (new)             |

---

## Next Steps

1. Run each section in Node.js: `node filename.js`
2. Modify examples to test understanding
3. Try writing functions without looking at examples
4. Build small projects combining multiple concepts
5. Practice on coding challenge sites (Codewars, Exercism)
