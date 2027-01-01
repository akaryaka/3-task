// удаляем дубликаты из массива
let arr = [1, 1, 2, 34, 5, 2, 1, "2"];

let newArr = arr.filter((item, index, array) => {
  return index === array.indexOf(item);
});

console.log(newArr);
