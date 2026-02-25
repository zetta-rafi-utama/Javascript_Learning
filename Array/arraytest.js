/**
 * write a function that returns true if there's duplicate in the array, and false otherwise.
 * SEE EXAMPLE BELLOW!
 * 
 * 
Example
console.log(containsDuplicate([1, 2, 3, 1])); // Output: true
console.log(containsDuplicate([1, 2, 3, 4])); // Output: false
console.log(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])); // Output: true

 * Determines if the array contains any duplicate value.

 * @param {number[]} nums - The input array of integers.
 * @return {boolean} Returns true if the array contains any duplicate value, false otherwise.
 */
function containsDuplicate(nums) {

    // Array Validation
    if (!Array.isArray(nums)) return false;

    // Sort the array and check for adjacent duplicates 
    const hasDuplicate = nums.slice().sort().some((num, index, sortedNums) => {

        return index > 0 && num === sortedNums[index - 1];
    });

    return hasDuplicate;


  }

console.log(containsDuplicate([1, 2, 3, 1])); // Output: true
console.log(containsDuplicate([1, 2, 3, 4])); // Output: false
console.log(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])); // Output: true
console.log(containsDuplicate([-1,1,-1,2,3]));
console.log(containsDuplicate([1,1,-1,0,0]));


