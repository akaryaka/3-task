// Объявите тип функции, параметром принимающей число и массив чисел, а результатом возвращающий массив чисел.

function pushArg(number: number, arr: number[]): number[] {
  let res: number[] = arr;
  res.push(number);

  return res;
}

console.log(pushArg(3, [3, 4, 6]));
