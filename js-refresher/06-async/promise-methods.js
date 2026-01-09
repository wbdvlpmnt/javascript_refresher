// ============================================

console.log('\n=== PROMISE METHODS ===');

// Promise.all - run in parallel
const multipleRequests = async () => {
  const promises = [
    fetchData(50),
    fetchData(100),
    fetchData(75)
  ];
  
  const results = await Promise.all(promises);
  console.log('All results:', results);
};

setTimeout(() => multipleRequests(), 200);


// ============================================
