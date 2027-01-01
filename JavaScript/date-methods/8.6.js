console.log(Math.PI);

const number = 5.7;

let randomNumber = randomNumberFunc(2, 88);

function randomNumberFunc(min, max) {
  let number = Math.floor(Math.random() * 100);
  if (min < number && max > number) {
    return number;
  } else {
    // рекурсия)
    return randomNumberFunc(min, max);
  }
}

console.log(randomNumber);
