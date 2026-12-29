// Terinery Operator is one of the conditional statement
// It has only two conditions

let age = 16;

let result = age >= 18 ? "You are an adult" : "You are still a child";

console.log(result);

let score = 51;
let total = score > 50 ? "You got succeed" : "You Faid the exame";

console.log(total);

// String Methods

// 1. toUpperCase()

let message = "i am from Afghanistan";

let uppercase = message.toUpperCase();

console.log(uppercase);

// toLowerCase()
console.log(uppercase.toLowerCase());

// substring(start, end) = it takes a part of an string

let text = "The weather is sunny";
let subtext = text.substring(4, 11);
console.log(subtext);

// include(keyword) it find information based on given keyword
let info =
  "AI stands for artificial intelligence, the capability of computer systems to do tasks usually linked to human intelligence—like learning from patterns, reasoning, solving problems, perceiving speech or images, and generating content";

let keyword = info.includes("speech");

console.log(keyword);

// trim() = it remove the spaces

let data = "     This is just a test.    ";
console.log("Before trim: ", data.length);

let trimed = data.trim();
console.log("After trim:", trimed.length);
console.log(trimed);

// slice()

let data1 = "Full Stack Web Developer";
let slicedData = data1.slice(0, 10);

console.log("Sliced Data:", slicedData);

// Spite()
let splitedData = data1.split(" ");
console.log("Splited Data: ", splitedData);

let joinedData = splitedData.join("-");
console.log(joinedData);

let name1 = "ahmad";

// let slicedName = name1.slice(2);

let name2 = "baman";

let part1 = name2.charAt(0).toUpperCase() + name2.slice(1);
let part2 = name2.slice(1);

let fullName = part1 + part2;

console.log(part1);
// console.log(part2);
// console.log(fullName);
