// bill.js split the bill between friends 
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;

console.log(`Bill: ${bill}`);
console.log(`Each friend pays: ${share}`);
console.log(`Leftover: ${leftover}`)

console.log(friends % 2 === 0);
console.log(wallet >= share && bill > 0);
console.log(Number("Ten"))

