let score = "33"
console.log(typeof score)
console.log(typeof(score))

let valueInNumber = Number(score)
console.log(typeof(valueInNumber))

// "33" => 33
//"33abv" => NaN(not an number)
// true => 1, false=>0

let isLoggedIn = 1
let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn);

//1=> true, 0=>false
//""=>false, "amruta"=>true

let someNumber = 33
let stringNumber = String(someNumber)
console.log(stringNumber)
console.log(typeof(stringNumber))

//*******************operations*******************************

let value = 3
let negValue = -value
console.log(negValue)
console.log(typeof(negValue))

console.log(2+2)
console.log(2-2)
console.log(2*2)
console.log(2/2)
console.log(2%3)
console.log(2**3)

let str1 = "Amruta"
let str2 = "Chavan"

let str3 = str1+str2
console.log(str3)

console.log("1" + 2) //12
console.log(1 + "2") //12
console.log("1" + 2 + 2) //122
console.log(1 + 2 + "2") //32
//here whichever datatype will be first it will cary the operation simultaneouly for eg. if (1 + 1 + "2") here first is number so it will add the number first so output will be 22 and if the first string will be ther ("2" + 1 + 1) then the output will be 211.


let num1, num2, num3
num1=num2=num3 = 2+2

let gameCounter = 100
gameCounter++ //increment by one
console.log(gameCounter)