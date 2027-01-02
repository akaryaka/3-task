// Укажите переменной тип функции:

let func = function (text: string): void {
  alert(text);
};

// правильная типизация
// let func: (text: string) => void = (text: string): void => {
// alert(text);
// };

func("text");

export {};
