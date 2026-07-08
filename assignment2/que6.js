let attempts = 0;
let value;
let generated = [];

while (attempts < 100) {
  value = Math.floor(Math.random() * 10) + 1;
  generated.push(value);
  attempts++;
  console.log(`Attempt ${attempts}: Generated ${value}`);
  if (value === 7) break;
}

let avg = generated.slice(0, -1).reduce((a,b) => a+b, 0) / (generated.length - 1);
console.log(`Success after ${attempts} attempts. Avg (excluding 7): ${avg.toFixed(2)}`);
