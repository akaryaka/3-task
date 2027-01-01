const encodeStr = `How's it going?`;
const decodStr = `How's%20it%20going%3F`;

let uncode1 = decodeURIComponent(decodStr);
let decode1 = encodeURIComponent(encodeStr);

console.log(uncode1);
console.log(decode1);
