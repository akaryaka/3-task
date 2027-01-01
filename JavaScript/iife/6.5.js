let currentNumber = 1000;

(function () {
  currentNumber = 900;
  console.log(currentNumber);
})();

(result = () => {
  currentNumber = 800;
  return currentNumber;
})();
// console.log(result());
console.log(currentNumber);
