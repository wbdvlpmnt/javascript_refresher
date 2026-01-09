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
