let text = "JavaScript Programming";
let vowels = "aeiouAEIOU";
let vowelCount = 0, consonantCount = 0, spaceCount = 0;
let freq = {};

for (let i = 0; i < text.length; i++) {
  let char = text[i];
  console.log(`Position ${i}: ${char}`);

  if (vowels.includes(char)) vowelCount++;
  else if (char === " ") spaceCount++;
  else if (/[a-zA-Z]/.test(char)) consonantCount++;

  freq[char] = (freq[char] || 0) + 1;
}

console.log("Vowels:", vowelCount);
console.log("Consonants:", consonantCount);
console.log("Spaces:", spaceCount);
console.log("Frequencies:", freq);
