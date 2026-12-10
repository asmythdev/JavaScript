// Immediate invoked function expressions

// wrap the function insied parenthesis for two reasons : 1) immediate execution 2)  prevention the global scope pollution 


// named IIFE :
(function chai(){
    console.log("DB connected")
}) (); // we have to stop this invoked function using ";" to stop the context

//unamed/ simple IIFE : 
// arrow fun
((name) =>{  // <-- parameter passed here
    console.log(`hey there, ${name}`)
}) ("asmit"); // <-- argument passed here 