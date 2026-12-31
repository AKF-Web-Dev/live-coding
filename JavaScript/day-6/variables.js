// 1. var = global scope = chanagable
// 2. let = functional level score = changable
// const = block level / function level scope

// 1. var
var age = 23;
age = 35;
console.log("I am ", age + " years old");

// 2. let

let fName = "Ahmad Karimi";
fName = "Ahmad Mohammadi";
console.log("My name is", fName);

// 3. const

const pass = "Login@123";
pass = "Login@2027$";
console.log("My password is", pass);
