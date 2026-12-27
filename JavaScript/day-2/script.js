// 1. integer
let x = 20;
console.log("The value of x is", x);

// 2. floating number
var score = 85.9;
console.log("The score is", score);

// 3. String
let name = "Karim";
console.log("My name is", name);

// 4. Array;
// index num   0.         1.      2        3.       4
let names = ["Ahmad", "karim", "Ali", "Khalid", "Fahim"];
// Accessing an arrray data
console.log("His name is", names[3]);

let students = ["Ahmad", "karim", "Ali", "Khalid", "Fahim"];
let stId = [1, 2, 3, 4, 5];

console.log("His name is", students[4] + " and his ID is", stId[4]);

// 5. Object

let info = {
  name: "Fahim",
  fatherName: "Sayed Haqil",
  age: 24,
  email: "fahim@gmail.com",
  skills: ["HTML", "CSS", "JavaScript"],
  address: "Faizabad, Badakhshan, Afghanistan",
};

let stInfo = info.name + " " + info.age;

console.log("My name is", info.name, "and I am", info.age);
// 6. Bolean

let adult = false;

console.log(adult === true ? "Your are 18 years old" : "You are still a child");

let num = "123";

console.log(typeof info);
