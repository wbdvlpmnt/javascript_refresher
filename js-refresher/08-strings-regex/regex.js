// ============================================

console.log('\n=== REGULAR EXPRESSIONS ===');

const text = 'Contact: john@example.com or jane@test.org';

// test - boolean check
const emailRegex = /\w+@\w+\.\w+/g;
console.log('Has email:', emailRegex.test(text));

// match - find matches
const emails = text.match(/\w+@\w+\.\w+/g);
console.log('Emails found:', emails);

// replace with regex
const masked = text.replace(/\w+@\w+\.\w+/g, '[EMAIL]');
console.log('Masked:', masked);

// Named capture groups
const phoneRegex = /(?<area>\d{3})-(?<number>\d{4})/;
const phoneMatch = '555-1234'.match(phoneRegex);
console.log('Phone groups:', phoneMatch?.groups);


// ============================================
