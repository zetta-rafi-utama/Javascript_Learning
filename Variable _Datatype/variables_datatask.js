/* TASK 1: DECLARE TWO VARIABLES */

console.log("--- TASK 1: Variable Declaration ---");

// 1. Declare two variables with my favorite book names
let book1 = "Harry Potter";   
const book2 = "Berserk"; 

console.log("Buku 1 (let): " + book1);
console.log("Buku 2 (const): " + book2);

// 1a. Update the value of the first with the name of my least favourite book
console.log("\n--- TASK 1a: Update Variable ---");
book1 = "The Lord of the Rings";
console.log("Buku 1 : " + book1);


// 1b. Define the second variable as a constant and try to update the value
console.log("\n--- TASK 1b: Update Const ---");
    
// book2 = "One Piece";

//catch error
try {
    book2 = "One Piece";
} catch (error) {
    console.log("Error updating const variable: " + error.message);
}



/* TASK 2: CONCAT VARIABLES*/

console.log("\n--- TASK 2: Concatenation ---");

let myBookList = "My Book List: " + book1 + " and " + book2;

console.log(myBookList);


/* NOTE: OTHER DATA TYPES */
console.log("\n---Data Types Exploration ---");

// 1. Number
let rating = 4.8; 

// 2. Boolean
let isAvailable = true;

// 3. Array
let genres = ["Fantasy", "Mystery", "Horror"];

// 4. Object
let bookDetail = {
    title: "One piece",
    pages: 400,
    isGood: true
};

console.log("Number (Rating):", rating);
console.log("Boolean (Available):", isAvailable);
console.log("Array (Genre):", genres);
console.log("Object (Book Detail):", bookDetail.title);