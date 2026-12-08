/* Types of Data in JS */ 
// 1) String :
let name = "Utkarsh";
let college = 'BIT Mesra';

console.log(name);
console.log(college);

// 2) Number:
let a = 10;
let b = 3.5;

console.log(a + b);

// 3) Boolean
let isLoggedIn = true;
let hasPermission = false;

console.log(isLoggedIn);

//4) Undefined vs. null
let undefVal;
let absentVal = null;

console.log(a); // undefined
console.log(b); // null

// typeof undefined = undefined
// typeof null = object

//5) Symbol :
let id1 = Symbol("id");
let id2 = Symbol("id");

console.log(id1 === id2); // false