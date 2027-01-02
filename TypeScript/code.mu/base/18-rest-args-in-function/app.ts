// Сделайте функцию, которая параметрами принимает любое количество чисел, а возвращает их сумму.

function sum(...numbers: number[]): number {
  let sum: number = 0;
  for (let i = 0; i < numbers[i]; i++) {
    sum += numbers[i];
  }
  return sum;
}

console.log(sum(2, 5, 6, 7, 7));
