/* PART 1: JS OPERATORS TASK */

console.log("--- OPERATORS TASK ---");

// DECLARE VARIABLES
const book1 = "Harry Potter";
const book2 = "Berserk"; 

console.log(`Book 1: ${book1}`);
console.log(`Book 2: ${book2}`);

// 1. COMPARISON OPERATOR
const isSameTitle = (book1 === book2);
console.log("\nAre the book titles the same? -> " + isSameTitle);


// 2. ARITHMETIC & COMPARISON (Prices)
// Create new 2 variables to contain price of your favourite books
const price1 = 650000; 
const price2 = 350000; 

console.log(`\nPrice 1: ${price1}`);
console.log(`Price 2: ${price2}`);

// a. Compare the variables which one have the highest price


//learnig continue
// let highestPrice;

// if (price1 - price2 > 0) {
//     highestPrice = price1;
// } else {
//     highestPrice = price2;

// }//ternary operator
// const highestPrice = price1 > price2 ? price1 : price2;

const highestPrice = price1 - price2 > 0 ? price1 : price2;


console.log("\nHighest Price (Ternary): " + highestPrice);



// b. Find the average price using arithmetic operator

const averagePrice = (price1 + price2) / 2;
console.log("Average Price is: " + averagePrice);


// c. TERNARY OPERATOR

// If average price > 500000 set "Expensive", else set "Cheap"
const priceCategory = averagePrice > 500000 ? "Expensive" : "Cheap";
console.log("Price Category (Ternary): " + priceCategory);


/* PART 2: LOGIC TEST (Maximum of Two Numbers) */
console.log("\n\n--- PART 2: LOGIC TEST (Maximum of Two Numbers) ---");

/**
 * Write a function max_of_two(a, b) that takes in two integers, 
 * a and b, and returns the maximum of the two numbers without using any arrays or built-in functions like max()
 */
// function max_of_two(a, b) {
//   // Your logic here
//     if (a > b) {
//         return a;
//     } else {
//         return b;
//     }
// }



// // Test Run
// console.log(`Max of 10 & 5: ${max_of_two(10, 5)}`);
// console.log(`Max of 45 & 66: ${max_of_two(45, 66)}`);

const max_of_two = (a, b) => a > b ? a : b;

console.log(`Max of 10 & 5 (Arrow Function): ${max_of_two(10, 5)}`);
console.log(`Max of 45 & 66 (Arrow Function): ${max_of_two(45, 66)}`);