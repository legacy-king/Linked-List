import { LinkedList } from './linked-list.js';

const list = new LinkedList();

// Test basic operations
list.append("dog");
list.append("cat");
list.append("parrot");

console.log(list.toString());
// Should output: ( dog ) -> ( cat ) -> ( parrot ) -> null

// Test insertAt
list.insertAt(1, "bird", "fish");
console.log(list.toString());
// Should output: ( dog ) -> ( bird ) -> ( fish ) -> ( cat ) -> ( parrot ) -> null

// Test other methods
console.log('Size:', list.size());  // 5
console.log('Head:', list.head());  // dog
console.log('Tail:', list.tail());  // parrot
console.log('At index 2:', list.at(2));  // fish
console.log('Contains cat?', list.contains('cat'));  // true
console.log('Index of fish:', list.findIndex('fish'));  // 2

// Test pop
const popped = list.pop();
console.log('Popped:', popped);  // dog
console.log(list.toString());
// ( bird ) -> ( fish ) -> ( cat ) -> ( parrot ) -> null

// Test removeAt
list.removeAt(1);
console.log(list.toString());
// ( bird ) -> ( cat ) -> ( parrot ) -> null