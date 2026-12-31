// 1. subtraing() // only a small part of a text and it doesn't support an array
// 2. slice()
// 3. splite()
let array = ["Apple", "Banana", "Orange", "Grapes"];
let text = "afghanistan";

let sub = text.substring(0, 3);
console.log("Substring: ", sub);

// let arrSub = array.substring(0, 4);

let slicetext = text.slice(0, 3);
console.log("Sliced:", slicetext);

let slicedArr = array.slice(0, 2);
console.log("Sliced Array:", slicedArr);

let message =
  "Abdul Karim is my brother Abdul Karim is my brotherAbdul Karim is my brotherAbdul Karim is my brotherAbdul Karim is my brotherAbdul Karim is my brotherAbdul Karim is my brotherAbdul Karim is my brotherAbdul Karim is my brotherAbdul Karim is my brotherAbdul Karim is my brotherAbdul Karim is my brotherAbdul Karim is my brotherAbdul Karim is my brotherAbdul Karim is my brotherAbdul Karim is my brother";
let splitedData = message.split(" ");
console.log(splitedData);

// let joinedData = splitedData.join("-");
// console.log(joinedData);
