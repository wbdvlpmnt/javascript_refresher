// ============================================

console.log('\n=== PROMISES ===');

// Promise basics
const fetchData = (delay) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(`Data fetched after ${delay}ms`);
    }, delay);
  });
};

// Using .then()
fetchData(100)
  .then(data => console.log(data))
  .catch(err => console.error(err));


// ============================================
