const myNumbers = [1,2,3,4,5,6,7,8,9,10]

// The map() method in JavaScript is used to transform every element of an array and return a new array containing the transformed elements.
// uses callback function 
// automatically returns the result
const result = myNumbers.map( (num) => num + 100)
console.log(result)

// chaining IN MAPS :

const newNum = myNumbers
                .map((num) => num*10)
                .map((num) => num+1) // it takes the value from the above transformation
console.log(newNum)