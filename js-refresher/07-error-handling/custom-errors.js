// ============================================

console.log('\n=== CUSTOM ERRORS ===');

// Custom errors
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

function validateAge(age) {
  if (age < 0) throw new ValidationError('Age cannot be negative');
  if (age > 150) throw new ValidationError('Age seems unrealistic');
  return true;
}

try {
  validateAge(-5);
} catch (error) {
  if (error instanceof ValidationError) {
    console.log('Validation failed:', error.message);
  }
}


// ============================================
