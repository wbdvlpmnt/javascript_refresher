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
