// ============================================

console.log('\n=== HIGHER-ORDER FUNCTIONS ===');

// Function that returns a function
const multiplier = (factor) => {
  return (number) => number * factor;
};

const double2 = multiplier(2);
const triple = multiplier(3);
console.log('Double 5:', double2(5));
console.log('Triple 5:', triple(5));


// ============================================
