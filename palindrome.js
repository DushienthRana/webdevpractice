function isPalindrome(str) {
  const cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleanStr === cleanStr.split("").reverse().join("");
}

console.log(isPalindrome("Racecar")); // Output: true
console.log(isPalindrome("Hello"));   // Output: false