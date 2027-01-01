let currentNumber = Math.floor(Math.random() * 10);
let userNumber = Number(prompt("угадайте число"));

console.log("первая проверка");
console.log(userNumber + "," + currentNumber);

while (userNumber !== currentNumber) {
  userNumber = Number(prompt("угадайте число"));
  console.log("2 проверка");
  console.log(userNumber + "," + currentNumber);
}
