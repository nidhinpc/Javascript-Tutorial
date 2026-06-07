// Type Conversion in JavaScript
let num = "123";
let convertedNum = Number(num); // Converts string to number
console.log(convertedNum); // Output: 123
console.log(typeof convertedNum); // Output: number

// Implicit type conversion (type coercion)
let result = "The number is: " + 123;
console.log(result); // Output: "The number is: 123"
console.log(typeof result); // Output: string

let sum = "5" + 10; // Implicitly converts 10 to a string
console.log(sum);   
console.log(typeof sum); // Output: string

let difference = "10" - 5;
console.log(difference); // Output: 5
console.log(typeof difference); // Output: number

// Explicit type conversion
let strNum = String(123); // Converts number to string
console.log(strNum); // Output: "123"
console.log(typeof strNum); // Output: string