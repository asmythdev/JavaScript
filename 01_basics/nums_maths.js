const age = 16
// console.log(age)
// console.log(typeof age)

const newAge = new Number(17)
// console.log(newAge)

// console.log(age.toString())
// console.log(age.toFixed(2))
const balance = 123.9090
// console.log(balance.toPrecision(5))

const amount = 1000000
// console.log(amount.toLocaleString("en-IN"))


// *****************   MATHS   ********************
// console.log(Math)
// console.log(Math.round(4.6))
// console.log(Math.ceil(4.2))
// console.log(Math.floor(4.2))
// console.log(Math.min(4,2,0,8))
// console.log(Math.max(4,2,0,8))
// console.log(Math.abs(-2))

// important : random() method will always give you the value btw 0 and 1.

console.log(Math.random())

console.log((Math.random()*10)+1)
console.log(Math.floor((Math.random()*10)+1))

const max = 20
const min = 10

console.log(Math.floor(Math.random()* (max - min + 1)) + min)