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
