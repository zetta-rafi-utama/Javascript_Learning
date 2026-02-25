/**
 * write a function that returns the majority element.
 * The majority element is the element that appears more than other element.
 * READ EXAMPLE BELOW!

console.log(majorityElement([3, 2, 3])); // Output: 3 
console.log(majorityElement([2, 2, 1, 1, 1, 2, 2])); // Output: 2 

 * You may assume that the majority element always exists in the array.

 * Returns the majority element from the input array of integers.

 * @param {number[]} nums - The input array of integers.
 * @return {number} Returns the majority element.
 */
function majorityElement(nums) {
  // Your logic here

  // Array Validation
    if (!Array.isArray(nums) || nums.length === 0) return null;

    // Blank object
    let scoreboard = {};
    
    // Majority element and count initialization
    let majorityNum = nums[0];
    let maxCount = 0;

    // loop through the array to count occurrences of each number
    for (let i = 0; i < nums.length; i++) {
        let currentNumber = nums[i];

        //if the number is not in the scoreboard, initialize it with 1, otherwise increment its count
        if (scoreboard[currentNumber] === undefined) {
            scoreboard[currentNumber] = 1;
        } else {
            scoreboard[currentNumber] += 1;
        }

        // maxCount comparison to find the majority element
        if (scoreboard[currentNumber] >= maxCount) {
            maxCount = scoreboard[currentNumber]; 
            majorityNum = currentNumber;         
        }
    }

    
    return majorityNum;


}

console.log(majorityElement([3, 2, 3])); // Output: 3 
console.log(majorityElement([2, 2, 1, 1, 1, 2, 2])); // Output: 2 
console.log(majorityElement([3,3,2,2]));