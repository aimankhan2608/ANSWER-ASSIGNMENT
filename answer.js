// 1
let student = {
    name: "Ali",
    marks: 45
};

if (student.marks >= 50) {
    console.log(student.name + " Passed");
} else {
    console.log(student.name + " Failed");
}



// 2

let prices = [100, 200, 300];
let total = 0;

for (let i = 0; i < prices.length; i++) {
    total += prices[i];
}

console.log("Total", total);



// 3

let email = "aa@gmail.com";
let password = "12345";

if (email === "aa@gmail.com" && password === "12345") {
    console.log("Login Successful");
} else {
    console.log("incorrect");
}

// 4

let products = [
    { name: "Shirt", stock: 10 },
    { name: "Shoes", stock: 0 }
];

for (let i = 0; i < products.length; i++) {
    if (products[i].stock > 0) {
        console.log(products[i].name + " Available");
    } else {
        console.log(products[i].name + " Out of Stock");
    }
}


// 5

let users = ["Ali", "Sara", "Ahmed"];
let search = "Sara";

if (users.includes(search)) {
    console.log("User Found");
} else {
    console.log("User Not Found");
}


// 6


let isMember = true;
let price = 1000;

if (isMember) {
    price *= 0.8;
}

console.log("Final Price:", price);

// 7




function User(name, age) {
    this.name = name;
    this.age = age;
}

let user1 = new User("Ali", 20);
let user2 = new User("Sara", 22);

console.log(user1, user2);

// 8

function BankAccount(name, balance) {
    this.name = name;
    this.balance = balance;

    this.deposit = function (amount) {
        this.balance += amount;
    };

    this.withdraw = function (amount) {
        this.balance -= amount;
    };
}

let acc = new BankAccount("Ali", 1000);
acc.deposit(500);
acc.withdraw(300);

console.log(acc.balance);

// 9

let cars = [
    { name: "Civic", available: true },
    { name: "Corolla", available: false }
];

for (let car of cars) {
    if (car.available) {
        console.log(car.name);
    }
}

// 10




let doll = {
    dress: "Casual"
};

function changeDress(newDress) {
    doll.dress = newDress;
}

changeDress("Party");
console.log(doll.dress);



// 11 (with the help of chatgpt)

let todos = [];

function addTask(task) {
    todos.push({ task });
}

function deleteTask(index) {
    todos.splice(index, 1);
}

function showTasks() {
    console.log(todos);
}

addTask("Study");
addTask("Workout");
deleteTask(0);
showTasks();

// 12



let students = [
    { name: "Ali", marks: 80 },
    { name: "Sara", marks: 40 },
    { name: "Ahmed", marks: 90 }
];

let topper = students[0];
for (let i = 0; i < students.length; i++) {
    if (students[i].marks > topper.marks) {
        topper = students[i];
    }
}
console.log("Topper:", topper.name);

for (let i = 0; i < students.length; i++) {
    if (students[i].marks < 50) {
        console.log("Failed:", students[i].name);
    }
}


// 13


let cart = [
    { name: "Item1", price: 100, qty: 2 },
    { name: "Item2", price: 50, qty: 3 }
];

let cartTotal = 0;

for (let i = 0; i < cart.length; i++) {
    cartTotal += cart[i].price * cart[i].qty;
}

console.log("Total:", cartTotal);


// 14


let movies = [
    { name: "Movie1", rating: 4 },
    { name: "Movie2", rating: 2 },
    { name: "Movie3", rating: 5 }
];

for (let i = 0; i < movies.length; i++) {
    if (movies[i].rating > 3) {
        console.log(movies[i].name);
    }
}

// 15

let attendance = [true, false, true, true];

let present = 0;

for (let i = 0; i < attendance.length; i++) {
    if (attendance[i]) {
        present++;
    }
}

console.log("Present Students:", present);