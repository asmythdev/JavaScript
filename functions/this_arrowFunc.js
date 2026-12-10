const user = {
    username: "asmit",
    price: 999,
    welcomeMessage: function(){
        // console.log(`${this.username}, just logged in`)
        // this refers to the current context : which means refers to the value of the same block
    }
}

// ************ Arrow Function *************
const chai = () =>{
    let name = "asmit"
    // console.log(this.name)
}

const addTwo = (num1, num2) =>{
    return num1+num2
}
// console.log(addTwo(2,3))

// you can also write it as :

const addthreeNumbers = (num1, num2, num3) => num1+num2+num3   // impicit return : basically return keyword is not used here
console.log(addthreeNumbers(2,2,2))


// you can return objects also
const returnObj = (num1, num2) => ({username: "asmit"})
console.log(returnObj(2,2))
