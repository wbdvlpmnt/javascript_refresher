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
