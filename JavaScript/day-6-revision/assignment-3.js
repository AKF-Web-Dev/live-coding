// Q.3

let packageCode = 5;

switch (packageCode) {
  case 1:
    console.log("1. Basic package $5");
    break;
  case 2:
    console.log("2. Standard package $10");
    break;
  case 3:
    console.log("3. Special package $20");
    break;
  case 4:
    console.log("4. Unlimited package $30");
    break;
  default:
    console.log("Incorrect pacakge code");
}

// Q.5
let attendace = 90;
let score = 85;
let familyIncome = 180;

if (score >= 85 && attendace >= 90 && familyIncome < 200) {
  console.log("You are qualified for scholarship!");
} else {
  console.log("You are not qualified for scholarship!");
}

// Q.6
let tempreture = 24;

let result = tempreture > 30 ? "Weather is hot" : "Weather is normal";

console.log(result);
