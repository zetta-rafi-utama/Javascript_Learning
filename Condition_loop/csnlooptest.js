/*
Title: Unique Characters

Description:
Write a function named hasUniqueCharacters that takes a string as input and returns true if the string contains all unique characters
, and false otherwise. You can assume that the string contains only lowercase alphabets (a-z).

Example:
console.log(hasUniqueCharacters("abcdefg")); // Output: true
console.log(hasUniqueCharacters("hello")); // Output: false
*/

function hasUniqueCharacters(str) {

  // Loop I: Untuk menunjuk huruf yang sedang "dipegang"
    for (let i = 0; i < str.length; i++) {
        
        // Loop II: Untuk membandingkan huruf yang dipegang (i) 
        for (let j = i + 1; j < str.length; j++) {
            
            // Jika huruf ke-i sama dengan huruf ke-j, maka return false
            if (str[i] === str[j]) {
                return false;
            }
        }
    }
  return true;
}


console.log(hasUniqueCharacters("abcdefg")); // Output: true
console.log(hasUniqueCharacters("hello")); // Output: false
console.log(hasUniqueCharacters("spectreuous")); 
console.log(hasUniqueCharacters("abcd123"));
console.log(hasUniqueCharacters("abcd1233"));
console.log(hasUniqueCharacters(1233));
