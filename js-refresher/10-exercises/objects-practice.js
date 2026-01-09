// ============================================

console.log('\n=== OBJECT EXERCISES ===');

// Exercise: Remove duplicates from array of objects
const items = [
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' },
  { id: 1, name: 'Item 1' }
];

const uniqueById = (arr) => {
  const seen = new Set();
  return arr.filter(item => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
};

console.log('Unique items:', uniqueById(items));
