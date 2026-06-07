// number data type in JavaScript is used to represent both integer and floating-point numbers.

let age = 25; // integer
let price = 19.99; // floating-point number
console.log("Age:", age);
console.log("Price:", price);

// JavaScript also supports special numeric values like Infinity, -Infinity, and NaN (Not-a-Number).
let infinityValue = Infinity;
let negativeInfinityValue = -Infinity;
let notANumberValue = NaN;
console.log("Infinity:", infinityValue);
console.log("Negative Infinity:", negativeInfinityValue);
console.log("Not a Number:", notANumberValue);

// typeof operator can be used to check the type of a variable
console.log("Type of age:", typeof age);
console.log("Type of price:", typeof price);
console.log("Type of infinityValue:", typeof infinityValue);
console.log("Type of notANumberValue:", typeof notANumberValue);

// bigint data type is used to represent integers that are too large to be represented by the number data type.

//2^53 - 1 = 9007199254740991 is the largest integer that can be safely represented in JavaScript using the number data type.
let bigIntValue = 9007199254740991n;

console.log(bigIntValue + 1n);
console.log(bigIntValue + 2n);

console.log("BigInt Value:", bigIntValue);
console.log("Type of bigIntValue:", typeof bigIntValue);
