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
