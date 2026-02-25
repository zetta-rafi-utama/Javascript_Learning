/*Based on the due date that was generated on JS Day 5, 
update the function to calculate the amount of payment for each month using array function. 
Then display the data as an array of objects that have values due date of payment and amount of payment, 
be careful the total amount of payment must be the same as total price of books purchased.
*/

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

    //Credit Schedule Generation
    if (creditDuration > 0 && totalPrice > 0) {
        let currentDate = new Date();

        // payment per month calculation
        let basePayment = Math.floor(totalPrice / creditDuration);
        
        // % of total price
        //let remainder = Math.floor(totalPrice % creditDuration);
        let remainder = (totalPrice % creditDuration);


        // array function
        let creditSchedule = Array.from({ length: creditDuration }).map((_, index) => {
            let nextMonthDate = new Date(currentDate);
            nextMonthDate.setMonth(currentDate.getMonth() + (index + 1));
            
            // calculate payment for this month, add remainder to the last month payment
            let isLastMonth = (index === creditDuration - 1);
            let paymentForThisMonth = isLastMonth ? (basePayment + remainder) : basePayment;

            // return object with term, due date and amount
            return {
                term: `Term ${index + 1}`,
                dueDate: nextMonthDate.toDateString(),
                amount: `${paymentForThisMonth}`
            };
        });

        console.log(remainder);
        
        //credit schedule display
        console.log("\n--- Credit Payment Schedule ---");
        console.log(creditSchedule);

        // total payment validation
        // let totalScheduledPayment = creditSchedule.reduce((sum, payment) => sum + parseInt(payment.amount), 0);
        // console.log(`\nTotal Scheduled Payment: IDR ${totalScheduledPayment}`);
        // console.log(`Total Price: IDR ${totalPrice}`);
        // console.log(`Payment Validation: ${totalScheduledPayment === totalPrice ? "Valid" : "Invalid"}`);



    }
}

//test cases
purchaseBook("Harry Potter", 100000, 10, 5, 2, 5, 3);
//purchaseBook("Firepunch", 350000, 20, 10, 5, 1, 3);
// purchaseBook("The Breaker", 500000, 15, 8, 0, 2, 0);
purchaseBook("The Alchemist", 99999, 5, 10, 3, 1, 3);
