// const tinderuser = new Object() // singleton object

const tinderuser ={
    id: 1,
    name: "asmit"
} // non singleton object
// console.log(tinderuser)

// combine two diff objects:
const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
// const obj3 = Object.assign( obj1, obj2) : you can use this 
// another method is spread operator : ...
const obj3 = {...obj1, ...obj2}
// console.log(obj3)


// Array of objects :

const users = [
    {
        id : 1,
        email: "asmit@gmail.com"
    },
    {
        id : 2,
        email: "asmyth@gmail.com"
    },
    {
        id : 3,
        email: "ap@gmail.com"
    }
]
// console.log(users[1].email)


// how to access all the keys of an objects :
// console.log(Object.keys(tinderuser)) // return all the keys in the form of array
// console.log(Object.values(tinderuser)) // return all the values in the form of array
// console.log(Object.entries(tinderuser)) // return the key:property pair in the form of an array
// console.log(tinderuser.hasOwnProperty('id')) // checks whether tinderuser has key value or not


// ************ Object Destructure *************
const course = {
    coursename : "Js in hindi",
    price : "999",
    courseInstructor : "Hitesh" 
}
// console.log(course.courseInstructor)


const{courseInstructor : instructor} = course
console.log(instructor)



// JSON : same as object, but it has no object name and the keys are defined in string format
//JSON (JavaScript Object Notation) is a lightweight data format used to store and exchange data between applications, servers, and APIs.
//In web development, JSON is extremely important because frontend and backend applications commonly use it to communicate.
// {
//     "name" : "asmit",
//     "age" : "20",
//     "course" : "JS in hindi"
// }

// JSON API can also be in the form of array of objects