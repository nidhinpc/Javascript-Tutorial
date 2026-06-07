// decrement is a function that takes a number as an argument and returns the number decremented by 1.
function decrement(num) {
    return num - 1;
}   
let number = 5;
let decrementedNumber = decrement(number);
console.log("Original number:", number);
console.log("Decremented number:", decrementedNumber);

// Using the decrement function in a loop
for (let i = 5; i > 0; i--) {
    console.log("Current number:", i);
    console.log("Decremented number:", decrement(i));
}


// Using the decrement function with an array of numbers
let numbers = [1, 2, 3, 4, 5];
let decrementedNumbers = numbers.map(decrement);
console.log("Original numbers:", numbers);
console.log("Decremented numbers:", decrementedNumbers);    

// Using the decrement function with a variable
let count = 5;
console.log("Initial count:", count);
count = decrement(count);
console.log("Count after decrementing:", count);

