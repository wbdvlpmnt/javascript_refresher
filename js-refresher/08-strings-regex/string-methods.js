// ============================================

console.log('\n=== STRING METHODS ===');

const str = '  Hello World  ';
console.log('Trimmed:', str.trim());
console.log('Uppercase:', str.toUpperCase());
console.log('Split:', str.trim().split(' '));
console.log('Includes "World":', str.includes('World'));
console.log('StartsWith "Hello":', str.trim().startsWith('Hello'));
console.log('Replace:', str.replace('World', 'JavaScript'));

// String interpolation and methods
const name2 = 'alice';
console.log('Capitalize:', name2.charAt(0).toUpperCase() + name2.slice(1));

// padStart/padEnd
const num = '5';
console.log('Padded:', num.padStart(3, '0')); // "005"


// ============================================
