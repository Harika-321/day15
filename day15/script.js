// 1. Check if number is positive, negative, or zero
let num = Number(prompt("Enter a number:"));
if (num > 0) {
  console.log("The number is positive");
} else if (num < 0) {
  console.log("The number is negative");
} else {
  console.log("The number is zero");
}

// 2. Voting eligibility
let age = Number(prompt("Enter your age:"));
if (age >= 18) {
  console.log("You are eligible to vote");
} else {
  console.log("You are not eligible");
}

// 3. FizzBuzz using else if
let fizzNum = Number(prompt("Enter a number for FizzBuzz:"));
if (fizzNum % 3 === 0 && fizzNum % 5 === 0) {
  console.log("FizzBuzz");
} else if (fizzNum % 3 === 0) {
  console.log("Fizz");
} else if (fizzNum % 5 === 0) {
  console.log("Buzz");
} else {
  console.log("Not divisible by 3 or 5");
}

// 4. Day of the week using switch
let dayNum = Number(prompt("Enter a number (1-7) to get the day of the week:"));
switch (dayNum) {
  case 1: console.log("Sunday"); break;
  case 2: console.log("Monday"); break;
  case 3: console.log("Tuesday"); break;
  case 4: console.log("Wednesday"); break;
  case 5: console.log("Thursday"); break;
  case 6: console.log("Friday"); break;
  case 7: console.log("Saturday"); break;
  default: console.log("Invalid number");
}

// 5. Show greater of two numbers
let val1 = Number(prompt("Enter first value:"));
let val2 = Number(prompt("Enter second value:"));
if (val1 > val2) {
  console.log(`${val1} is greater`);
} else if (val2 > val1) {
  console.log(`${val2} is greater`);
} else {
  console.log("Both are equal");
}

// 6. Basic calculator using switch-case
let number1 = Number(prompt("Enter first number:"));
let number2 = Number(prompt("Enter second number:"));
let operator = prompt("Enter operator (+, -, *, /):");

switch (operator) {
  case "+": console.log(number1 + number2); break;
  case "-": console.log(number1 - number2); break;
  case "*": console.log(number1 * number2); break;
  case "/": console.log(number1 / number2); break;
  default: console.log("Invalid operator");
}

// 7. Even or Odd using ternary operator
let evenOddNum = Number(prompt("Enter a number to check even or odd:"));
console.log(evenOddNum % 2 === 0 ? "Even" : "Odd");

// 8. Grade assignment
let score = Number(prompt("Enter your score:"));
let grade;
if (score > 90) {
  grade = "A";
} else if (score > 80) {
  grade = "B";
} else if (score > 70) {
  grade = "C";
} else if (score > 60) {
  grade = "D";
} else {
  grade = "F";
}
console.log("Your grade is: " + grade);

// 9. Confirm continuation
if (confirm("Do you want to continue?")) {
  console.log("Thanks for continuing!");
} else {
  console.log("Goodbye!");
}

// 10. Login check with logical operators
let username = prompt("Enter username:");
let password = prompt("Enter password:");

if (username === "admin" && password === "1234") {
  console.log("Access granted");
} else {
  console.log("Access denied");
}

// 11. Default value using ||
let name = prompt("Enter your name:") || "Guest";
console.log("Hello, " + name);

// 12. Leap year check
let year = Number(prompt("Enter a year:"));
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
  console.log(year + " is a leap year");
} else {
  console.log(year + " is not a leap year");
}

// 13. Check if input is a number
let input = prompt("Enter a number:");
if (!isNaN(input) && input.trim() !== "") {
  console.log("Valid number entered");
} else {
  console.log("Not a number");
}

// 14. Template literal for name, score, grade
let userName = prompt("Enter your name:");
let userScore = Number(prompt("Enter your score:"));
let userGrade;
if (userScore > 90) {
  userGrade = "A";
} else if (userScore > 80) {
  userGrade = "B";
} else if (userScore > 70) {
  userGrade = "C";
} else if (userScore > 60) {
  userGrade = "D";
} else {
  userGrade = "F";
}
console.log(`Hello ${userName}, your score is ${userScore} and grade is ${userGrade}`);

// 15. Passport eligibility using &&
let passportAge = Number(prompt("Enter your age:"));
let isCitizen = prompt("Are you a citizen? (yes/no)").toLowerCase() === "yes";

if (passportAge >= 18 && isCitizen) {
  console.log("You are eligible to apply for a passport");
} else {
  console.log("You are not eligible to apply for a passport");
}
