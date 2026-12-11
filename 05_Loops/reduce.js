//The reduce() method in JavaScript is used to process all elements of an array and reduce them to a single value.
// the single value can be a number, string , an object or another array.

// There are two important parameters:
//Parameter	Meaning
//accumulator	Stores the accumulated result
//currentValue	Current element being processed
//initialValue	Initial value of the accumulator

const numbers = [1, 2, 3];

const sum = numbers.reduce((acc, curr) => {
    return acc + curr;
}, 0);

// console.log(sum);

// you can also write it as :
const total = numbers.reduce( (acc,curr) => ( acc + curr), 0)
console.log(total)


// we can also use this method in array of objects 
const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 }
];

const totalPrice = products.reduce((acc, product) => {
    return acc + product.price;
}, 0);

console.log(totalPrice);