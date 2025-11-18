class member{
    constructor(firstName, lastName, age) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
        // this.email = email;
    }

    // Getter
    get firstName() {
        return this._firstName;
    }

    get lastName() {
        return this._lastName;
    }   

    get fullName() {
        return `${this.firstName} ${this.lastName}`;
    }

    get age() {
        return this._age;
    }

    // get email() {
    //     return this._email;
    // }

    // Setter
    set firstName(name) {
        // this._firstName = name;
        // if (typeof name !== "string") {
        //     throw new Error("First name must be a string");
        // } else if (typeof name === "string" && name.length > 0) {
        //     this._firstName = name;
        // } else {
        //     // throw new Error("First name cannot be empty");
        //     this._firstName = "Unknown";
        // }

         if (typeof name === "string" && name.length > 0) {
            this._firstName = name;
        } else {
            this._firstName = "Unknown";
        }
    }

    set lastName(name) {
        this._lastName = name;
    }

    set fullName(name) {
        [this.firstName, this.lastName] = name.split(" ");
    }

    set age(age) {
        if (age < 0) {
            throw new Error("Age cannot be negative");
        }
        this._age = age;
    }

    greet(){
        console.log(`Hello, my name is ${this.fullName} and I am ${this.age} years old.`);
    }
}

let member1 = new member("John", "Doe", 30);
let member2 = new member("Jane", "Smith", 25);
let member3 = new member("A", "Dan",26);
let member4 = new member(122,311,31);

member1.greet(); 
console.log("-----");
member2.greet(); 
console.log("-----");
member3.greet(); 
console.log("-----");
member4.greet(); 
console.log("-----");

console.log(member1.firstName); 
console.log(member1.lastName);  
console.log(member1.fullName);  
console.log(member1.age);      
console.log("-----");

console.log(member2.firstName); 
console.log(member2.lastName);  
console.log(member2.fullName);  
console.log(member2.age);      
console.log("-----");

console.log(member3.firstName); 
console.log(member3.lastName);  
console.log(member3.fullName);  
console.log(member3.age);      
console.log("-----");