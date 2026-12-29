// Arithmantic operations

// 1. addition =  a+b;
let a = 2;
let b = 4;
let result = a + b;
console.log("The result is", result);

// 2. substraction = a-b
let c = 4;
let d = 3;
let total = c - d;
console.log("The result is", total);

// 3. Multiplication x*y
let x = 5;
let y = 4;
let res = x * y;

console.log("Result", res);

// 4. Divistion a/b;
let t = 6;
let n = 3;
let resul = t / n;
console.log("Result is", resul);

// 5. Reminder => f/i = reminder
let f = 8;
let i = 4;

let reminder = f % i;

console.log(reminder);

// 6. Comparision
//      - a>b => a is greater than b
//      - a<b => a is smaller than b
//      - a>=b => a is greater or equals to b
//      - a<=b => a is smaller or eqauls to b
//      - a=b => a is exactly equals to b
//      - a==b => it check if a is equals to b without considering the data type
//      - a===b => it check if a is equals to b considering the data type
//        -a!==b => a is not eqauls to be
//         AND Operation &&

let m = 6;
let v = 5;

// Grather than
console.log("Greater:", m > v);

// Less than
console.log("Less than:", m < v);

console.log("Greater & Equals:", m >= v);
console.log("Less than & Equals:", m <= v);

let q = 6;
let u = 6;

let rusults = q != u;

console.log(q == u);
console.log(q === u);

console.log(q !== u);

// AND Operator = both of the conditions should be true

let age = 22;
let hasCertificate = false;

let conclusion = age >= 18 && hasCertificate === true;

console.log("I am the result: ", conclusion);

// OR Operator || = only one condition has to be true

let num = age >= 18 || hasCertificate === true;
console.log("I am OR:", num);

// Number methods
// 1. Math
//    - pow = power

let p = 5;
let w = 4;

// it takes two values
let power = Math.pow(p, w);

console.log(power);

// Math.min() = find the minimum number

let num1 = 10;
let num2 = 20;
let num3 = 30;
let num4 = 3;

// num1 = num1 + 3;
// Shortcut

num1 += 4;

// increament
num1++;

// num1+1;

// Decrement
num1--;

// num1-1;

console.log("New value", num1);

let min = Math.min(num1, num2, num3, num4);

console.log("The minimum number is:", min);

// Math.max() = find the maximum number

let max = Math.max(num1, num2, num3, num4);
console.log("The max number is:", max);

// Max.sqrt() = it shows the square root of a number

let square = Math.sqrt(num1);
console.log("The Square root is", square);

// Math.radom() = generate radom numbers

// Math.floor() show the lower number
let vari = 50.2;

// Math.ceil() show one number higher
console.log("Ceil", Math.ceil(vari));

console.log("Floor:", Math.floor(vari));

let random = Math.random() * 100;

// ParseInt() = converts string to number
let string = "56.65";

console.log(typeof string);

let covert = parseInt(string);
console.log("The result is", typeof covert);

// ParseFloat() = convert the decial number from
// string to number

let teach = "34.56";
console.log(teach);
let convert2 = parseFloat(teach);
console.log(convert2);
