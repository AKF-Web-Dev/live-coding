// 1. If else statement

let fullName = "Fahim Naseri";
let salary = 30000;
let currency = "AFG";
let tax;

// let fullName = "Fahim Naseri", salary=20000, currency = "AFN";

if (fullName === "Fahim Naseri" && salary <= 5000) {
  tax = "0%";
} else if (salary > 5000 || salary < 10000) {
  tax = "5%";
} else if (salary > 10000 || salary <= 20000) {
  tax = "15%";
} else {
  tax = "30%";
}

console.log(
  "Your salary is:",
  salary + " and you need to pay:",
  tax + " as tax",
);

// let taxGroup = salary > 6000 || salary < 10000 ? "5%" : "0%";
// taxGroup = salary > 11000 || salary <= 20000 ? "10%" : "5%";

// console.log("Your tax is:", taxGroup);

if (fullName === "Fahim Naseri") {
  console.log("You entered the correct name:", fullName);
} else {
  console.log("You entered the wrong name");
}
