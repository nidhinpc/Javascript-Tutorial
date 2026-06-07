// increment is a function that takes a number as an argument and returns the number incremented by 1.
function increment(num) {
    return num + 1;
}   
let number = 5;
let incrementedNumber = increment(number);
console.log("Original number:", number);
console.log("Incremented number:", incrementedNumber);

// Using the increment function in a loop
for (let i = 0; i < 5; i++) {
    console.log("Current number:", i);
    console.log("Incremented number:", increment(i));
}

// Using the increment function with an array of numbers
let numbers = [1, 2, 3, 4, 5];
let incrementedNumbers = numbers.map(increment);
console.log("Original numbers:", numbers);
console.log("Incremented numbers:", incrementedNumbers);

// Using the increment function with a variable
let count = 0;
console.log("Initial count:", count);
count = increment(count);
console.log("Count after incrementing:", count);
