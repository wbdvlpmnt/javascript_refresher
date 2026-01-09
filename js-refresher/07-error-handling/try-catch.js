// ============================================

console.log('\n=== ERROR HANDLING ===');

// Try-catch-finally
function divide(a, b) {
  try {
    if (b === 0) throw new Error('Cannot divide by zero');
    return a / b;
  } catch (error) {
    console.error('Error caught:', error.message);
    return null;
  } finally {
    console.log('Division operation completed');
  }
}

console.log('10 / 2 =', divide(10, 2));
console.log('10 / 0 =', divide(10, 0));


// ============================================
