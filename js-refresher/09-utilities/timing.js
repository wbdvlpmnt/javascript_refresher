// ============================================

console.log('\n=== TIMING ===');

// setTimeout
const timeoutId = setTimeout(() => {
  console.log('Timeout executed');
}, 50);

// clearTimeout
// clearTimeout(timeoutId); // uncomment to cancel

// setInterval
let intervalCount = 0;
const intervalId = setInterval(() => {
  console.log('Interval tick:', ++intervalCount);
  if (intervalCount >= 2) clearInterval(intervalId);
}, 30);


// ============================================
