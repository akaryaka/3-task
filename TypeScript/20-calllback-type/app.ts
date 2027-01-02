function make(num: number, func: (num: number) => number): number {
  return func(num);
}

console.log(
  make(3, function (num: number): number {
    return num ** 2;
  }),
);
