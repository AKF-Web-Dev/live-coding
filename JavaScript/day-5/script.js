let grade;
let score = 90;
let studentName = "Fahim Nasiri";
let age = 24;
let attendance = 90;
let feedback = "";

// If else Statement
if (score >= 90) {
  grade = "A";
} else if (score >= 80) {
  grade = "B";
} else if (score >= 70) {
  grade = "C";
} else if (score >= 60) {
  grade = "D";
} else {
  grade = "F";
}

// Check eligibility for new semister
let eligibilityForNewSemister;

// if (score >= 60 && attendance >= 75) {
//   eligibilityForNewSemister = "You can start new semister";
// } else {
//   eligibilityForNewSemister = "You can not start the new semister!";
// }

score >= 60 && attendance >= 75
  ? (eligibilityForNewSemister = "Eigible")
  : (eligibilityForNewSemister = "Not Eligible");

// faild to pass
let result = score >= 60 ? "Passed" : "Faild";

// Switch case

switch (grade) {
  case "A":
    feedback = "Excellent!";
    break;
  case "B":
    feedback = "Very Good!";
    break;
  case "C":
    feedback = "Good!";
    break;
  case "D":
    feedback = "Try harder!";
    break;
  case "F":
    feedback = "You need to repeat the course!";
    break;
  default:
    feedback = "You don't enter your grade";
}

console.log("-----------------------------");
console.log("    Student Information");
console.log("-----------------------------");
console.log("Student Name:", studentName);
console.log("Student age:", age);
console.log("-----------------------------");
console.log("     Academic Information");
console.log("-----------------------------");
console.log("Attendace record:", attendance + "%");
console.log("Total Score:", score + "%");
console.log("Your grade is:", grade);
console.log("Your eligibility status:", eligibilityForNewSemister);
console.log("Your exame result:", result);
console.log("-----------------------------");
console.log("      Teacher feedback");
console.log("-----------------------------");
console.log("Teacher Feedback:", feedback);
