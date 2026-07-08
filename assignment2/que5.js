let nums = [1,2,3,4,5,6,7,8,9,10];

let squaredNumbers = nums.map(n => n ** 2);
let stringNumbers = nums.map(n => `Number: ${n}`);
let evenOddArray = nums.map(n => n % 2 === 0 ? "even" : "odd");
let objectArray = nums.map(n => ({ value: n, isEven: n % 2 === 0 }));
let chained = nums.map(n => n ** 2).map(n => n.toString());

console.log("Squared:", squaredNumbers);
console.log("String:", stringNumbers);
console.log("Even/Odd:", evenOddArray);
console.log("Objects:", objectArray);
console.log("Chained:", chained);
