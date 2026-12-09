const name = "Asmit"
const age = 50

// using backticks is a good practise : string interpolation 
console.log(`My name is ${name} and my age is ${age}`)

const gamename = new String('Asmyth')
console.log(gamename[0])
console.log(gamename.length)
console.log(gamename.toUpperCase());
console.log(gamename)
console.log(gamename.charAt(2))
console.log(gamename.indexOf('t'))

const newString = gamename.substring(0,5)
console.log(newString)

const anotherString = gamename.slice(-4, 4)
console.log(anotherString)

const myName = "Asmit-Pratyush"
console.log(myName.split('-'))
console.log(myName.replace('-', ' '))