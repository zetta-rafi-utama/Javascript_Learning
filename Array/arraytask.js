// Function to process book purchases and generate credit schedules
function purchaseBook(bookTitle, price, discountPercent, taxPercent, stockAmount, purchaseAmount, creditDuration) {

    const storeName = "Zetta Bookstore";
    let isStockAvailable = true; 
    
    // Store initial stock for receipt generation
    let initialStock = stockAmount; 
    
    // Calculate final price per item
    let discountAmount = price * (discountPercent / 100); 
    let priceAfterDiscount = price - discountAmount;
    let taxAmount = priceAfterDiscount * (taxPercent / 100);
    let finalPricePerBook = priceAfterDiscount + taxAmount;

    let totalPrice = 0;

    // Process purchasing iteration
    for (let i = 1; i <= purchaseAmount; i++) {
        
        // Stop iteration if item is out of stock
        if (stockAmount === 0) {
            console.log("\nBreak: Out of stock");
            break; 
        }

        // Deduct stock and accumulate total price
        stockAmount = stockAmount - 1; 
        totalPrice = totalPrice + finalPricePerBook;
    }

    // Print Receipt
    console.log(`\n==================================`);
    console.log(`          ${storeName}`);
    console.log(`==================================`);
    console.log(`Item Name        : ${bookTitle}`);
    console.log(`Original Price   : IDR ${price}`);
    console.log(`Discount (${discountPercent}%)  : IDR ${discountAmount}`);
    console.log(`Price After Disc : IDR ${priceAfterDiscount}`);
    console.log(`Tax (${taxPercent}%)       : IDR ${taxAmount}`);
    console.log(`----------------------------------`);
    console.log(`Final Price/Item : IDR ${finalPricePerBook}`);
    console.log(`Qty Requested    : ${purchaseAmount}`);
    console.log(`Stock Before     : ${initialStock}`); 
    console.log(`Stock After      : ${stockAmount}`); 
    console.log(`----------------------------------`);
    console.log(`TOTAL Price      : IDR ${totalPrice}`); 
    console.log(`==================================\n`);

    // Check restock status
    if (stockAmount > 0) {
        console.log("Status: can be purchased again.");
    } else {
        console.log("Status: cannot be purchased again.");
    }


    // array function map
    
    if (creditDuration > 0) {
        let currentDate = new Date();
        
        // Generate an array of due dates for each term using Array.from and map
        let dueDatesArray = Array.from({ length: creditDuration }).map((_, index) => {

            // Create a new date object for each term to avoid modifying the currentDate
            let nextMonthDate = new Date(currentDate);

            // Set the month for the next term
            nextMonthDate.setMonth(currentDate.getMonth() + (index + 1));
            
            return `Term ${index + 1}: Due on ${nextMonthDate.toDateString()}`;
        });
        
        console.log("\n--- Credit Due Dates ---");
        console.log(dueDatesArray);
    }
}

//test cases
purchaseBook("Harry Potter", 100000, 10, 5, 2, 5, 3);
purchaseBook("Firepunch", 350000, 20, 10, 5, 3, 6);
purchaseBook("The Breaker", 500000, 15, 8, 0, 2, 0);