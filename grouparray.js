const students = [
  { name: "Aarav", grade: "A" },
  { name: "Diya", grade: "B" },
  { name: "Rohan", grade: "A" }
];

function groupBy(arr, key) {
  return arr.reduce((acc, obj) => {
    const group = obj[key];
    acc[group] = acc[group] || [];
    acc[group].push(obj);
    return acc;
  }, {});
}

console.log(groupBy(students, "grade"));
// Output: { A: [{ name: "Aarav", grade: "A" }, { name: "Rohan", grade: "A" }], B: [{ name: "Diya", grade: "B" }] }