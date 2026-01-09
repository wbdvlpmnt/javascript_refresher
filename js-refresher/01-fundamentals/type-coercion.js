// ============================================

console.log('\n=== TYPE COERCION ===');

// Falsy values: false, 0, "", null, undefined, NaN
console.log('Falsy checks:');
console.log('  0 ==', Boolean(0));
console.log('  "" ==', Boolean(""));
console.log('  null ==', Boolean(null));
console.log('  undefined ==', Boolean(undefined));

// == vs ===
console.log('Loose equality:');
console.log('  5 == "5":', 5 == "5");    // true (coercion)
console.log('  5 === "5":', 5 === "5");  // false (strict)

// Nullish coalescing (??) vs OR (||)
const val1 = 0 || 'default';        // 'default' (0 is falsy)
const val2 = 0 ?? 'default';        // 0 (only null/undefined trigger ??)
console.log('|| vs ??:', { val1, val2 });

// typeof
console.log('Types:', {
  number: typeof 42,
  string: typeof 'hello',
  boolean: typeof true,
  object: typeof {},
  array: typeof [],  // "object" - use Array.isArray()
  null: typeof null, // "object" - JavaScript quirk!
  undefined: typeof undefined,
  function: typeof (() => {})
});


// ============================================
