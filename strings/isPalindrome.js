//two-pointer technique

// function isPalindrome(str) {
//   let i = 0,
//     j = str.length - 1;
//   while (i < j) {
//     if (str.charAt(i) !== str.charAt(j)) {
//       return false;
//     }
//     i++;
//     j--;
//   }
//   return true;
// }

// console.log(isPalindrome("abcde"));
// console.log(isPalindrome("a"));
// console.log(isPalindrome(""));

//time O(n) space O(1);

//----------------------------------------------------

// function isPalindrome(str) {
//   return str === str.split("").reverse().join("");
// }

// console.log(isPalindrome("abccba"));
// console.log(isPalindrome("abcccdsa"));

//time O(n) space O(n)
