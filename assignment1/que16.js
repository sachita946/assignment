let people = [];

function addPerson(name, age, hobbies) {
  people.push({ name, age, hobbies });
}

function findPersonsInAgeRange(min, max) {
  return people.filter(p => p.age >= min && p.age <= max);
}

function listAllUniqueHobbies() {
  let allHobbies = people.flatMap(p => p.hobbies);
  return [...new Set(allHobbies)];
}

addPerson("sachita", 25, ["Reading", "Traveling"]);
addPerson("kritika", 30, ["Gaming", "Cooking"]);
addPerson("neema", 22, ["Reading", "Gaming"]);

console.log("Age 20-28:", findPersonsInAgeRange(20, 28));
console.log("Unique hobbies:", listAllUniqueHobbies());
