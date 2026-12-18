const promiseOne = new Promise(function(resolve, reject){
    // create an asynch task : DB calls, cryptography, network
    setTimeout(function(){
        console.log("Asynch task is done")
        resolve()
    }, 2000)
    })

    promiseOne.then(function(){
        console.log("Promise consumed")
    })

new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("asynch task 2")
        resolve()
    }, 2000)
}).then(function(){
    console.log("promise 2 consumed")
})


const promiseThree = new Promise(function(resolve, reject){

    setTimeout(function(){
        console.log("Asynch task is done")
        resolve({name:"asmit", email:"abc@gmail.com"})
    }, 2000)
    })

    promiseThree.then(function(i){
        console.log(i)
})

const PromiseFour = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = false
        if(!error){
            resolve({username:"asmit", password:"abc123"})
        }
        else{
            reject('Error : something went wrong')
        }
    }, 1000)
})
PromiseFour.then((user) => {
    console.log(user)
    return user.username
}).then((username) => {
    console.log(username)
}).catch(function(error){
    console.log(error)
}).finally(() => console.log("promise is either resolved or rejected"))


const PromiseFive = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = false
        if(!error){
            resolve({username:"Javascript", password:"abc123"})
        }
        else{
            reject('Error : JS went wrong')
        }
    }, 1000)
})
async function consumePromiseFive(){
    try {
        const response = await PromiseFive
    } catch (error) {
        console.log(error)
    }
}
consumePromiseFive()


// async function getAllUsers(){
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')

//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("E: ", error);
//     }
// }

//getAllUsers()

fetch('https://api.github.com/users/hiteshchoudhary')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) => console.log(error))

// promise.all
// yes this is also available, kuch reading aap b kro.