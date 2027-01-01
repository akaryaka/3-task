const str = "heLlo sCaM";

function strUpdate(str) {
  let newStr = str.toLowerCase();
  const currentArr = [];
  let arr = newStr.split(" ");
  arr.forEach((element) => {
    let newElem = element.slice(0, 1).toUpperCase();
    let lastItem = element.slice(1);
    let currentString = newElem + lastItem;
    element = currentString;
    currentArr.push(element);
  });
  return currentArr.join(" ");
}

console.log(strUpdate(str));
