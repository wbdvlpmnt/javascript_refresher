// ============================================

console.log('\n=== ARRAY EXERCISES ===');

// Exercise: Group array of objects by property
const students = [
  { name: 'Alice', grade: 'A' },
  { name: 'Bob', grade: 'B' },
  { name: 'Charlie', grade: 'A' },
  { name: 'David', grade: 'C' }
];

const groupBy = (arr, key) => {
  return arr.reduce((acc, item) => {
    const group = item[key];
    if (!acc[group]) acc[group] = [];
    acc[group].push(item);
    return acc;
  }, {});
};

console.log('Grouped by grade:', groupBy(students, 'grade'));

// Exercise: Flatten nested array
const nested = [1, [2, [3, [4, 5]]], 6];
const flatten = (arr) => arr.flat(Infinity);
console.log('Flattened:', flatten(nested));


// ============================================
