const str = "I love JavaScript";
let newStr = str.toLowerCase();
let vowelLetter = ["a", "e", "i", "o", "u"];
let newNumberStr;

vowelLetter.forEach((item, index) => {
  newStr = newStr.replaceAll(vowelLetter[index], index);
});

console.log(newStr);
