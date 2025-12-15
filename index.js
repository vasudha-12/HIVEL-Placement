const fs = require("fs");
const data = JSON.parse(fs.readFileSync("input.json", "utf8"));
const k = data.keys.k;
const degree = k - 1;
function convertToDecimal(value, base) {
  let result = BigInt(0);
  for (let ch of value.toLowerCase()) {
    let digit;
    if (ch >= '0' && ch <= '9') {
      digit = ch.charCodeAt(0) - 48;
    } else {
      digit = ch.charCodeAt(0) - 87; // a = 10
    }
    result = result * BigInt(base) + BigInt(digit);
  }
  return result;
}
let roots = [];
for (let key in data) {
  if (key === "keys") continue;
  const base = parseInt(data[key].base);
  const value = data[key].value;
  const decimalValue = convertToDecimal(value, base);
  const root = Math.log(Number(decimalValue)) / Math.log(base);
  roots.push(root);
}
roots = roots.slice(0, k);
let product = 1;
for (let r of roots) product *= r;
const c = (degree % 2 === 0) ? product : -product;
console.log("Constant c =", c);