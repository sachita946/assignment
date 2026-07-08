let numbers = [1, 2, 3, 4, 5];

numbers.forEach(num => console.log(`Number: ${num}`));
numbers.forEach(num => console.log(num * 2));
numbers.forEach((val, idx) => console.log(`Index ${idx}: Value ${val}`));

let sum = 0;
numbers.forEach(n => sum += n);
console.log("Total sum:", sum);
