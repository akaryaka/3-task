const obj = {
  value1: 2,
  value2: 3,
  value3: "str",
};

const arr = [2, 3, "str"];

for (item in obj) {
  console.log(item + ": " + obj[item]);
}

for (item in arr) {
  console.log(item);
}

// console.log();
