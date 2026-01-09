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
