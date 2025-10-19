// Rest Operator...
// gathers/collects items
// destructuring, functions
// placement important, careful with the same name
// rest when declare function, spread when invoke the function

// arrays
const fruits = ['apple', 'orange', 'lemon', 'banana', 'pear'];
const [apple,...restFruits] = fruits;
console.log(apple,restFruits)


// object
const person = { name: 'john', lastName: 'smith', job: 'developer' };

const {name,...rest} = person;
console.log(name,rest)