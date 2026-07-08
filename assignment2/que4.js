let car = {
  brand: "Toyota",
  model: "Camry",
  year: 2023,
  color: "Blue",
  features: ["ABS", "Airbags", "GPS"],
  owner: {
    name: "sachita",
    age: 35,
    contact: {
      email: "sac@email.com",
      phone: "123-456-7890"
    }
  }
};

// Top-level
for (let key in car) {
  console.log(`${key}: ${car[key]}`);
}

// Recursive
function printNested(obj, prefix = "") {
  for (let key in obj) {
    let value = obj[key];
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      printNested(value, `${prefix}${key}.`);
    } else {
      console.log(`${prefix}${key}: ${value}`);
    }
  }
}

printNested(car);
