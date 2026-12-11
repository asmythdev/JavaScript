const myNum = [1,2,3,4,5,6,7,8,9,10]

// The filter() method in JavaScript is used to create a new array containing only those elements that satisfy a given condition.

// The callback function checks each element and returns:
// - true → Keep the element.
// - false → Remove the element from the result.

const numbers = myNum.filter( (i) => i>=4)
// console.log(numbers)


// you can also do it with the help of for each loop : lil bit complex 

const newNum = []
myNum.forEach( (i) => {
    if(i>=4){
        newNum.push(i)
    }
} )
// console.log(newNum)

// You can also use this method in filtering out array of objects

const students = [
    { name: "Aman", marks: 85 },
    { name: "Rahul", marks: 32 },
    { name: "Utkarsh", marks: 75 },
    { name: "Rohit", marks: 25 }
];

const passed = students.filter( (i) => i.marks >= 40);

console.log(passed); 