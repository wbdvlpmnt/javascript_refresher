// ============================================

console.log('\n=== SETS AND MAPS ===');

// Set - unique values
const uniqueNumbers = new Set([1, 2, 2, 3, 3, 4]);
uniqueNumbers.add(5);
console.log('Set:', [...uniqueNumbers]);
console.log('Has 3:', uniqueNumbers.has(3));

// Map - key-value pairs (any type as key)
const userMap = new Map();
userMap.set('id', 123);
userMap.set('name', 'Bob');
userMap.set({ role: 'admin' }, true);
console.log('Map size:', userMap.size);
console.log('Map get name:', userMap.get('name'));


// ============================================
