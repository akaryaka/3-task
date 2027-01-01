let sales = ["milk", "bread", "apples"];

// banans, eggs
sales.splice(1, 1, "bananas", "eggs");
console.log(sales);

sales.splice(sales.length - 1, 1);

console.log(sales);

sales.sort();

console.log(sales);

console.log(sales.indexOf("milk"));

sales.splice(sales.indexOf("bananas"), 1, "carrots", "lettuce");

console.log(sales);

let newSales = ["juice", "pop"];

let result = sales.concat(newSales);

let result2 = result.concat(newSales);
console.log(result2);

let indexPop = [];
let max = 0;

for (let i = 0; i < result2.length; i++) {
  if (result2[i] == "pop") {
    if (i > max) {
      max = i;
    }
  }
}

console.log(max);
