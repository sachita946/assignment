let fruits = ["apple", "banana", "cherry", "date", "elderberry", "fig", "grape"];
let history = [];

fruits.splice(2, 1);
history.push("Removed 'cherry' at index 2");

fruits.splice(2, 0, "grape", "kiwi");
history.push("Added 'grape', 'kiwi' at index 2");

fruits.splice(-2, 2, "mango", "orange");
history.push("Replaced last 2 with 'mango', 'orange'");

function modifyArray(arr, action, index, ...items) {
  if (action === "add") {
    arr.splice(index, 0, ...items);
    history.push(`Added ${items.join(", ")} at index ${index}`);
  } else if (action === "remove") {
    let removed = arr.splice(index, items.length);
    history.push(`Removed ${removed.join(", ")} at index ${index}`);
  }
}

console.log("Final array:", fruits);
console.log("History:", history);
