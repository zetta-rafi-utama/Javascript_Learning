// Fungsi dengan parameter lengkap sesuai instruksi awal + instruksi baru
function purchaseBook(bookTitle, price, discountPercent, taxPercent, stockAmount, purchaseAmount) {

    const storeName = "Zetta Bookstore";
    let isStockAvailable = true; 
    
    // Arithmetic operators
    let discountAmount = price * (discountPercent / 100); 
    let priceAfterDiscount = price - discountAmount;
    let taxAmount = priceAfterDiscount * (taxPercent / 100);
    
    // Harga akhir
    let finalPricePerBook = priceAfterDiscount + taxAmount;

    // Variabel penampung total harga
    let totalPrice = 0;

    // loop iteration
    for (let i = 1; i <= purchaseAmount; i++) {
        
        // break when amount of book is already out of stock
        if (stockAmount === 0) {
            console.log("\nBreak: Out of stock!");
            break; 
        }

        // if stock is available, process the purchase
        stockAmount = stockAmount - 1; 
        totalPrice = totalPrice + finalPricePerBook;
    }

    // tampilan receipt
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
    console.log(`Stock Available  : ${stockAmount}`);
    console.log(`Qty Requested    : ${purchaseAmount}`);
    console.log(`----------------------------------`);
    console.log(`TOTAL Price    : IDR ${totalPrice}`); 
    console.log(`==================================\n`);

    console.log("Remaining Stock: " + stockAmount);

    // Display text if amount of book after purchasing can be purchased again or not
    if (stockAmount > 0) {
        console.log("Status: can be purchased again.");
    } else {
        console.log("Status: cannot be purchased again.");
    }

}



// Test run
purchaseBook("Harry Potter", 100000, 10, 5, 2, 5);
purchaseBook("Firepunch", 350000, 20, 10, 5, 3);
purchaseBook("The Breaker", 500000, 15, 8, 0, 2);