// ============================================

console.log('\n=== JSON OPERATIONS ===');

const obj2 = { name: 'Alice', age: 30, active: true };
const jsonString = JSON.stringify(obj2);
console.log('Stringified:', jsonString);

const parsed = JSON.parse(jsonString);
console.log('Parsed:', parsed);

// Pretty print JSON
const prettyJson = JSON.stringify(obj2, null, 2);
console.log('Pretty JSON:\n', prettyJson);


// ============================================
