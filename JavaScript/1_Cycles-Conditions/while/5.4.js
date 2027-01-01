let myTable = [];
let row = 2;
let column = 3;
let counter = 0;

for (let i = 0; i < row; i++) {
  myTable.push([]);

  for (let j = 0; j < column; j++) {
    myTable[i].push(j);
  }
}

console.table(myTable);
