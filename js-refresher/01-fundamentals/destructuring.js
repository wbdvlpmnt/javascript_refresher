// ============================================

console.log('\n=== ADVANCED DESTRUCTURING ===');

// Default values
const { x = 10, y = 20 } = { x: 5 };
console.log('With defaults:', { x, y }); // { x: 5, y: 20 }

// Renaming
const { name: userName, age: userAge } = { name: 'Tom', age: 30 };
console.log('Renamed:', { userName, userAge });

// Nested destructuring
const data = {
  user: {
    id: 1,
    profile: { email: 'test@test.com', phone: '123' }
  }
};
const { user: { profile: { email } } } = data;
console.log('Nested email:', email);

// Rest in destructuring
const { a, b, ...rest } = { a: 1, b: 2, c: 3, d: 4 };
console.log('Rest:', rest); // { c: 3, d: 4 }

// Array destructuring with rest
const [first, second, ...others] = [1, 2, 3, 4, 5];
console.log('Array rest:', { first, second, others });

// Swapping variables
let var1 = 1, var2 = 2;
[var1, var2] = [var2, var1];
console.log('Swapped:', { var1, var2 });


// ============================================
