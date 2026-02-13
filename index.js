console.log("Hello, World!");
// Variables 
const name = "Micheal"
let age = "30"
    age = "31"

//Data Types 
const names = ["Micheal", "Sarah", "John"] //Array
const person = {name: "Alice", 
    age: 30, 
    isActive: false} //Object
const isStudent = true //Boolean
const score = null //Null
let address //Undefined 

//Functions: Reusable code
//Arrow function
const greet = (name) => {
    return `Hello, ${name}!`
}   
console.log(greet("Ade"))   
//Function declaration
function add(a, b) {
    return a + b
}
console.log(add(5, 3))
//Function expression
const multiply = function(a, b) {
    return a * b
}
console.log(multiply(4, 6)) 

//Real Backend function Example:
 const isValidEmail = (email) => {  
    return email.includes("@") && email.includes(".");
};

const calculateTotal = (items) => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};




//Arrays:Working with lists 
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(num => num * 2);
console.log(doubled) //[2, 4, 6, 8, 10] 

const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); //[2, 4]   

const found = numbers.find(num => num > 3);
console.log(found); //4

const sum = numbers.reduce((total, num) => total + num, 0);

//Backend Example:
const users = [
    {name: "Alice", age: 17, email: "alice@example.com", role: "user"},
    {name: "Bob", age: 25, email: "bob@example.com", role: "admin"},
    {name: "Charlie", age: 30, email: "charlie@example.com", role: "user"}
];
 
//Get all Adults
const adults = users.filter(user => user.age >= 18);
console.log(adults); //[{name: "Bob", age: 25, email: "bob@example.com", role: "admin"}, {name: "Charlie", age: 30, email: "charlie@example.com", role: "user"}]    

//Get Admin names
const adminNames = users
.filter(user => user.role === "admin")
.map(user => user.name);
console.log(adminNames); //["Bob"]

//Object: Complex data structure
const car = {
    make: "Toyota",
    model: "Camry",
    year: 2020,
    start: function() {
        console.log("Car started")
}
}
car.start() //Car started


