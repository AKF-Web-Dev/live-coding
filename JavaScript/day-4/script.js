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
