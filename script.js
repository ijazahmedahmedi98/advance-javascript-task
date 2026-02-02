let number = [1, 2, 3, 4, 5];
let num = number.map(n => n * 3)
console.log(`task 1 :- ${num}`);


let arr = [12, 5, 8, 130, 44] ;
let newarr = arr.filter(f => f > 10)
console.log(`task 2 :- ${newarr}`);


let fruits = ["apple", "banana", "mango"].forEach(fruit => {
  console.log(`task 3 :- Fruit: ${fruit}`);
});

const users = [
 { name: "Ali", age: 22 },
 { name: "Sara", age: 18 },
 { name: "Ahmed", age: 25 }
];

let userName = users.map(user => user.name)
console.log(`task 4 :- ${userName}`);

let userFilter = users.filter(f => f.age >= 18)
console.log(`task 5 :- ` , userFilter);

const products = [
 { id: 1, name: "Laptop" },
 { id: 2, name: "Phone" },
 { id: 3, name: "Tablet" }
];
let findProducts = products.find(p => p.id === 2)
console.log(`task 6 :- ` ,findProducts);


const scores = [70, 85, 90, 60];
let greatScore = scores.every(e => e > 50)
console.log(`task 7 :- ${greatScore}`);


const emails = ["test@gmail.com", "hello@yahoo.com", "admin@gmail.com"];
const hasGmail = emails.some(email => email.includes('@gmail.com'));
console.log(`task 8 :- ${hasGmail}`);


