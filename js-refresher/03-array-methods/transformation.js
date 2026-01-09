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
