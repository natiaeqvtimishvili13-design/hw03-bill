// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const eachShare = (bill - leftover) / friends;

if (friends % 2 === 0) {
  console.log("Friends count is even");
} else {
  console.log("Friends count is odd");
}

console.log("Exact split:", leftover === 0);

if (wallet >= eachShare && bill > 0) {
  console.log("Enough money and bill is greater than 0");
} else {
  console.log("Not enough money or invalid bill");
}

console.log("Bill:", bill);
console.log("Each share:", eachShare);
console.log("Leftover:", leftover);

// Number("ten") returns NaN because "ten" cannot be converted into a valid number
console.log(Number("ten"));