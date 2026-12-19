class user{
    constructor(username, email,password){
        this.username = username
        this.email = email
        this.password = password
    }

    encryptPass(){
        return `${this.password}abc`
    }
}
const chai = new user("chai", "abc@gmail.com", "123")
console.log(chai.encryptPass())