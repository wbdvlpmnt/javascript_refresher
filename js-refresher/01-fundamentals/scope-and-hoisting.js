// ============================================

console.log('\n=== SCOPE & HOISTING ===');

// Block scope (let/const) vs function scope (var)
function scopeExample() {
  var x = 1;
  let y = 2;
  const z = 3;
  
  if (true) {
    var x = 10;  // same variable (function-scoped)
    let y = 20;  // different variable (block-scoped)
    const z = 30; // different variable (block-scoped)
    console.log('Inside block:', { x, y, z }); // 10, 20, 30
  }
  
  console.log('Outside block:', { x, y, z }); // 10, 2, 3
}
scopeExample();

// Hoisting
console.log('var hoisted:', typeof varHoisted); // undefined (hoisted)
// console.log(letNotHoisted); // ReferenceError
var varHoisted = 'I am hoisted';
let letNotHoisted = 'I am not hoisted';


// ============================================
