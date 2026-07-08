let arr1 = [1,2,3], arr2 = [4,5,6];

let concatResult = arr1.concat(arr2);
let spreadResult = [...arr1, ...arr2];

let arr3 = [7,8,9];
let combinedConcat = arr1.concat(arr2, arr3);
let combinedSpread = [...arr1, ...arr2, ...arr3];

console.log("Concat:", concatResult);
console.log("Spread:", spreadResult);
console.log("Combined Spread:", combinedSpread);
