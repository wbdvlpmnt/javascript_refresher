// ============================================

console.log('\n=== ASYNC/AWAIT ===');

// Using async/await
const getData = async () => {
  try {
    const data = await fetchData(150);
    console.log('Async/await:', data);
  } catch (error) {
    console.error('Error:', error);
  }
};

getData();


// ============================================
