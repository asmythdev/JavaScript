// for loops

for (let i = 0; i <= 10; i++) {
    const element = i;
    // console.log(element)
    
}

// we can loops inside loops :
for (let i = 1; i <=5; i++) {
    // console.log(`Table of : ${i}`)
    for (let j = 1; j <=10; j++) {
        // console.log(`${i}*${j}  =  ${i*j}`)
        
    }
}


// print array elementss :

const myArray = ['superman', 'spiderman', 'batman']
// console.log(myArray.length)
for (let i = 0; i < myArray.length; i++) {
    const element = myArray[i];
    // console.log(element)
    
}

// break and continue :

for (let i = 1; i <=20; i++) {
    if(i == 5){
        continue
    }
    if(i == 10){
        console.log("10 detected")
        break
    }
    console.log(`The value is : ${i}`)
    
    
}
