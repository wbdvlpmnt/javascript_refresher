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
