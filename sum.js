function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}

console.log(sumArray([10, 20, 30, 40])); // Output: 100