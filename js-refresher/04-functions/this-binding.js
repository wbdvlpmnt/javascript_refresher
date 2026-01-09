// ============================================

console.log('\n=== THIS BINDING ===');

const obj = {
  name: 'Object',
  regularFunc: function() {
    console.log('Regular function this:', this.name);
  },
  arrowFunc: () => {
    console.log('Arrow function this:', this.name); // inherits outer this
  },
  nestedExample: function() {
    console.log('Outer this:', this.name);
    
    // Regular function loses context
    setTimeout(function() {
      console.log('setTimeout regular this:', this.name); // undefined
    }, 0);
    
    // Arrow function preserves context
    setTimeout(() => {
      console.log('setTimeout arrow this:', this.name); // 'Object'
    }, 10);
  }
};

obj.regularFunc();
obj.arrowFunc();
obj.nestedExample();

// bind, call, apply
function greetFunc(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}

const person2 = { name: 'Bob' };
console.log('Call:', greetFunc.call(person2, 'Hello', '!'));
console.log('Apply:', greetFunc.apply(person2, ['Hi', '.']));
const boundGreet = greetFunc.bind(person2, 'Hey');
console.log('Bind:', boundGreet('!!!'));


// ============================================
