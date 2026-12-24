// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

const result = score >= 51 ? "passed" : "not passed";

let message;
switch (grade) {
  case "A":
    message = "Excellent!";
    break;
  case "B":
    message = "Very good!";
    break;
  case "C":
    message = "Good job.";
    break;
  case "D":
    message = "Not bad.";
    break;
  case "E":
    message = "You made it.";
    break;
  case "F":
    message = "Try again.";
    break;
  default:
    message = "Unknown grade.";
    break;
}

console.log(`Score: ${score}, grade: ${grade}, ${result}. ${message}`);
 
