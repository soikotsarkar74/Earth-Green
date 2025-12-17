1. What is the difference between var, let, and const
var x = 10; 
let y = 20; 
const z = 30; 

2.What is the difference between map(), forEach(), and filter()

const numbers = [1,2,3];
numbers.forEach(n => console.log(n)); 
const doubled = numbers.map(n => n*2); 
const evens = numbers.filter(n => n%2===0); 

3.What are arrow functions in ES6
const add = (a,b) => a + b;

4.How does destructuring assignment work in ES6
const person = { name: "John", age: 25 };
const { name, age } = person;
const numbers = [1,2,3];
const [a,b] = numbers;

5.Explain template literals in ES6. How are they different from string concatenation
const name = "Alice";
const age = 20;
const message = `My name is ${name} and I am ${age} years old.`;