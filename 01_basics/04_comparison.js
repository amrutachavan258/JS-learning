// console.log(2>1);
// console.log(2<1);
// console.log(2>=1);
// console.log(2<=1);
// console.log(2==2);
// console.log(2!=1);

console.log("2" > 1);
//this print true because here it converts the 2 string into the number then it compares the number.

console.log(null > 0); //false
console.log(null==0); //false
console.log(null >= 0); //true
//here the reason is that an equality check == and comparison > < >= <= works differently.
// Comparison convert null to a Number, treating it as 0. 
// Thats why (3) null >= 0 is true and (1) > 0 is false.

console.log(undefined == 0);

// ===
console.log("2" === 2);
