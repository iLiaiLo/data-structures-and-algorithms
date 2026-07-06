// function isAnagram(str1, str2) {
//   if (str1.length !== str2.length) return false;
//   const hash = {};
//   for (let i = 0; i < str1.length; i++) {
//     hash[str1[i]] = (hash[str1[i]] || 0) + 1;
//   }
//   for (let j = 0; j < str2.length; j++) {
//     if (!hash[str2[j]]) return false;
//     hash[str2[j]]--;
//   }
//   return true;
// }

// console.log(isAnagram("abc", "aab"));

//time O(n) space O(n) n is number of unique characters

// function isAnagram(str1, str2) {
//   if (str1.length !== str2.length) return false;
//   return Array.from(str1).sort().join("") === Array.from(str2).sort().join("");
// }

// console.log(isAnagram("aba", "aab"));

//time O(n*logn) space O(n) where n is length of one of the string
