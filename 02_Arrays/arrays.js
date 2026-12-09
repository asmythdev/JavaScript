const myArr = [1,2,3,4,5]

// zero based indexing is present in Arrays
// you can store diff types of data in an array such string/number, etc

// console.log(myArr[0])

const myArr2 = new Array(5,6,7,8,9)
// console.log(myArr2[3])

myArr.push(6)
// console.log(myArr)

myArr.unshift(0)
// console.log(myArr)
myArr.shift()
// console.log(myArr)

// slice : returns a subarray from an array and it doesnt include the last index, also it does not update/change the actual array.
// splice : returns a subarray from an array but it does include the last index, also it change the actual array by removing the subarray from the actual array

console.log("A", myArr)
const newArr1 = myArr.slice(1,3)
console.log(newArr1)

console.log("B", myArr)

const newArr2 = myArr.splice(1,3)
console.log(newArr2)

console.log("C", myArr)