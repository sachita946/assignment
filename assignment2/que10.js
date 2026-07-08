function generateTable(start, end) {
  console.log("    | " + Array.from({length: end - start + 1}, (_, i) => (start + i).toString().padStart(4)).join(" ") + " | Sum");
  console.log("----+" + "-".repeat((end - start + 1) * 5) + "+-----");

  let columnSums = Array(end - start + 1).fill(0);
  let total = 0;

  for (let i = start; i <= end; i++) {
    let row = `${i}`.padStart(3) + " |";
    let rowSum = 0;

    for (let j = start; j <= end; j++) {
      let val = i * j;
      row += val === j * j ? val.toString().padStart(3) + "*" : val.toString().padStart(4);
      rowSum += val;
      columnSums[j - start] += val;
      total += val;
    }

    console.log(row + " | " + rowSum);
  }

  console.log("----+" + "-".repeat((end - start + 1) * 5) + "+-----");
  console.log("Sum | " + columnSums.map(n => n.toString().padStart(4)).join(" "));
  console.log("Total sum:", total);
}

generateTable(1, 5);
