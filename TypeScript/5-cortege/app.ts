let date: [string, number] = ["januar", 1];
let date1: readonly [string, number, boolean?] = ["januar", 1];

date[0] = "asas";
console.log(date);

export {};
