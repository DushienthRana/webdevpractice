function areAnagrams(str1, str2) {
  const format = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "").split("").sort().join("");
  return format(str1) === format(str2);
}

console.log(areAnagrams("listen", "silent")); // Output: true
console.log(areAnagrams("hello", "world"));   // Output: false