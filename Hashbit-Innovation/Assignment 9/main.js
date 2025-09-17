// 1. Write a JavaScript function that declares a variable using let, const, and var. What is the difference in scope for each?
function variableScopeDemo() {
  var varVariable = "I am var";         // Function-scoped
  let letVariable = "I am let";         // Block-scoped
  const constVariable = "I am const";   // Block-scoped and cannot be reassigned

  console.log("var:", varVariable);
  console.log("let:", letVariable);
  console.log("const:", constVariable);
}
variableScopeDemo();

console.log("------------------------------");

// 2. Create an array called fruits that contains five different fruit names. 
// Write a function that returns the second fruit in the array.
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
function getSecondFruit() {
  return fruits[1];
}
console.log("Second fruit:", getSecondFruit());

console.log("------------------------------");

// 3. Write a function that takes an array as an argument, 
// adds a new element to the end using push(), and removes the last element using pop().
function modifyArray(arr) {
  arr.push("NewElement");
  arr.pop();
  return arr;
}
console.log("Modified array:", modifyArray(["A", "B", "C"]));

console.log("------------------------------");

// 4. Create an array of numbers and write a function that uses the map() method 
// to return a new array containing each number squared.
const numbers = [1, 2, 3, 4, 5];
function squareNumbers(arr) {
  return arr.map(num => num * num);
}
console.log("Squared numbers:", squareNumbers(numbers));

console.log("------------------------------");

// 5. Write a function that filters out all even numbers from an array using filter() 
// and returns the new array of odd numbers.
function filterOddNumbers(arr) {
  return arr.filter(num => num % 2 !== 0);
}
console.log("Odd numbers:", filterOddNumbers([10, 15, 20, 25, 30]));

console.log("------------------------------");

// 6. Create an object called person with properties for name, age, and occupation. 
// Write a function that logs a greeting message using these properties.
const person = {
  name: "Gauri",
  age: 21,
  occupation: "Developer"
};
function greetPerson(p) {
  console.log(`Hello, my name is ${p.name}. I am a ${p.age}-year-old ${p.occupation}.`);
}
greetPerson(person);

console.log("------------------------------");

// 7. Write a function that takes an object with properties width and height 
// and returns the area of a rectangle (width * height).
function calculateArea(rect) {
  return rect.width * rect.height;
}
console.log("Area of rectangle:", calculateArea({ width: 5, height: 10 }));

console.log("------------------------------");

// 8. Given an object with various properties, 
// write a function that returns an array of the object’s keys using Object.keys().
function getObjectKeys(obj) {
  return Object.keys(obj);
}
console.log("Object keys:", getObjectKeys({ a: 1, b: 2, c: 3 }));

console.log("------------------------------");

// 9. Write a function that takes two objects and merges them into one 
// using Object.assign(). Return the new object.
function mergeObjects(obj1, obj2) {
  return Object.assign({}, obj1, obj2);
}
console.log("Merged object:", mergeObjects({ x: 1 }, { y: 2 }));

console.log("------------------------------");

// 10. Create an array of numbers and write a function that uses the reduce() method 
// to calculate the sum of all the numbers in the array.
const nums = [10, 20, 30, 40];
function sumArray(arr) {
  return arr.reduce((acc, curr) => acc + curr, 0);
}
console.log("Sum of array:", sumArray(nums));