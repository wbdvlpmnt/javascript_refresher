// ============================================

console.log('\n=== PERFORMANCE ===');

// Performance timing
console.time('operation');
const largeArray = Array.from({ length: 1000000 }, (_, i) => i);
const sumLarge = largeArray.reduce((a, b) => a + b, 0);
console.timeEnd('operation');


// ============================================
