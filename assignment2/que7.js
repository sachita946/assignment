let correct = 6;
let testGuesses = [3, 7, 5, 8, 6];
let i = 0;

do {
  let guess = testGuesses[i];
  console.log(`Attempt ${i+1}: Guess ${guess} - ${guess === correct ? "Correct!" : guess < correct ? "Too low!" : "Too high!"}`);
  if (guess === correct) break;
  i++;
} while (i < testGuesses.length);

console.log(`Success rate: ${((i+1)/testGuesses.length)*100}%`);
