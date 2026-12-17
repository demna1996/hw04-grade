// grade.js - grade for a score from 0 to 100

const score = 33;
let grade;

if (score < 0 || score > 100) {
  grade = "Invalid score";
} else if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 51) {
  grade = "D";
} else {
  grade = "F";
}

const result = score >= 51 ? "passed" : "not passed";

switch (grade) {
  case "A":
    console.log("Excellent");
    break;
  case "B":
    console.log("Good");
    break;
  case "C":
    console.log("Average");
    break;
  case "D":
    console.log("Below Average");
    break;
  case "F":
    console.log("Fail");
    break;
  default:
    console.log("Invalid grade");
}

console.log(`Score: ${score}, Grade: ${grade}, Result: ${result}`);
