/* PART 1: BOOK PURCHASING FUNCTION  */

/*
Try create a book purchasing function that has parameters detail of a book, percentage of the discount, percentage of tax. Then display all the parameters with additional data:
- Amount of discount
- Price after discount
- Amount of tax
- Price after tax

Note:
The function must have at least:
- Constant variable
- Boolean, number, string variable
- Assignment, addition, addition, subtraction, multiplication, division operator

*/

function purchaseBook(bookTitle, price, discountPercent, taxPercent) {

    // Constant variable,
    const storeName = "Zetta Bookstore";

    //Validate price input
    if (typeof price !== 'number' || price <= 0) {
        console.log("Invalid price input.");
        return;
    }

    // Validate stock (Boolean variable)
    let isStockAvailable = true;
    if (!isStockAvailable) {
        console.log(`Sorry, ${bookTitle} is out of stock.`);
        return;
    }

    // Validate discount input
    if (typeof discountPercent !== 'number' || discountPercent < 0 || discountPercent > 100) {
        console.log("Invalid discount percentage input.");
        return;
    }
    // Validate tax input
    if (typeof taxPercent !== 'number' || taxPercent < 0 || taxPercent > 100) {
        console.log("Invalid tax percentage input.");
        return;
    }

    // Other variables
    const currency = "IDR";
    
    // Amount of discount
    const discountAmount = price * (discountPercent / 100); 

    // Apply discount
    const priceAfterDiscount = price - discountAmount;

    // Amount of tax
    const taxAmount = priceAfterDiscount * (taxPercent / 100);

    // 4. Final calculation
    const finalPrice = priceAfterDiscount + taxAmount;

    // --- Print Receipt ---
    // Gunakan .toFixed(2) agar tampilan rapi (2 angka di belakang koma)

    console.log(`\n=== RECEIPT: ${storeName} ===`);
    console.log(`Book Title        : ${bookTitle}`);
    console.log(`Original Price    : ${currency} ${price.toFixed(2)}`);
    console.log(`-------------------------------`);
    console.log(`Discount (${discountPercent}%)    : - ${currency} ${discountAmount.toFixed(2)}`);
    console.log(`Price After Disc  : ${currency} ${priceAfterDiscount.toFixed(2)}`);
    console.log(`Tax (${taxPercent}%)          : + ${currency} ${taxAmount.toFixed(2)}`);
    console.log(`-------------------------------`);
    console.log(`FINAL PRICE       : ${currency} ${finalPrice.toFixed(2)}`);
    console.log(`===============================\n`);

    return finalPrice; 
}


// Example purchases

// Book 1: "Harry Potter", Price: 100000, Discount: 10%, Tax: 5%
purchaseBook("Harry Potter", 100000, 10, 5);

// Book 2: "Berserk", Price: 200000, Discount: 15%, Tax: 10%
purchaseBook("Berserk", 200000, 15, 10);




/*
 * PART 2: PRIME NUMBER CHECKER
 * Write a Node.js function isPrime(n) that takes an integer n as an argument and returns true if n is a prime number and false otherwise.
 */

function isPrime(n) {

    // Exclude numbers less than 2
    if (n < 2) return false;

    // Check divisibility from 2 to n-1
    for (let i = 2; i < n; i++) {

        // Modulus operator to check if n is divisible by i
        if (n % i === 0) {
            return false;
        }
    }

    // If n is not divisible by any number from 2 to n-1, it is prime
    return true;
}

// Test Run
console.log("Is 10 Prime? -> " + isPrime(10));
console.log("Is 43 Prime? -> " + isPrime(43));
console.log("Is 1 Prime? -> " + isPrime(1));
console.log("Is -3 Prime? -> " + isPrime(-3));
console.log(isPrime(47));