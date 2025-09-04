            //////////1- Write a program that allow to user enter number then printit.

// var number = prompt("Enter a number");

// console.log(number);

//////////2- Write a program that take number from user then print yes if that number can divide by 3 and 4 otherwise print no.

//    var number = prompt("Enter a number:");

// number = parseInt(number);
// if (number % 3 === 0 & number % 4 === 0) {
//     console.log("Yes");
// } else {
//     console.log("No");
// }

//////////3- Write a program that allows the user to insert 2 integers then print the max.

// var num1 = parseInt(prompt("Enter the first number"));
// var num2 = parseInt(prompt("Enter the second number"));

// var max;
// if (num1 > num2) {
//     max = num1;
// } else {
//     max = num2;
// }
// console.log(max);

//////////4- Write a program that allows the user to insert an integer then print negative if it is negative number otherwise print positive.

// var num = parseInt(prompt("Enter number"));

// if (num < 0) {
//     console.log("negative");
// } else {
//     console.log("positive");
// }

//////////5- Write a program that take 3 integers from user then print the max element and the min element.

// var num1 = parseInt(prompt("Enter the first number"));
// var num2 = parseInt(prompt("Enter the second number"));
// var num3 = parseInt(prompt("Enter the third number"));

// var max = Math.max(num1, num2, num3);
// var min = Math.min(num1, num2, num3);
// console.log("max element =", max);
// console.log("min element =", min);

//////////6- Write a program that allows the user to insert integer number then check If a number is oven or odd.

// var num = parseInt(prompt("Enter number"));

// if (num % 2 === 0) {
//     console.log("even");
// } else {
//     console.log("odd");
// }

//////////8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u) then print vowel otherwise print consonant.

// var char = prompt("Enter a letter");
// char = char.toLowerCase();

// if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
//     console.log("vowel");
// } else {
//     console.log("consonant");
// }

//////////9- Write a program that allows user toinser tinteger thenprinta ll numbers between 1 to that’s number.

// var num = parseInt(prompt("Enter number"));

// for (var i = 1; i <= num; i++) {
//     console.log(i);
// }

//////////10- Write a program that allows userto insert integerthen print a multiplication table up to 12.

// var num = Number(prompt("Enter number"));

// if (num === num) {
//     for (var i = 1; i <= 12; i++) {
//         console.log(num * i);
//     }
// } else {
//     console.log("Please enter a valid integer.");
// }

//////////11- Writeaprogramthatallowstousertoinsertnumberthenprintallevennumbers between 1 to this number.

// var num = +prompt("Enter a number");

// if (num === num) {
//     for (var i = 2; i <= num; i += 2) {
//         console.log(i);
//     }
// } else {
//     console.log("Please enter a valid number.");
// }


//////////12- Write a program that takes two integers and then prints the power.

// var base = +prompt("Enter the base number:");
// var exponent = +prompt("Enter the exponent:");

// if (base === base && exponent === exponent) {
//     var result = 1;
//     for (var i = 1; i <= exponent; i++) {
//         result = result * base;
//     }
//     console.log(result);
// } else {
//     console.log("Please enter valid numbers.");
// }

//////////12.2- Write a program to enter marks of five subjects and calculate total, average and percentage.

// var total = 0;

// for (var i = 1; i <= 5; i++) {
//     var mark = +prompt("Enter marks of subject " + i + ":");
//     if (mark != mark) {
//         console.log("Please enter a valid number.");
//         break;
//     }
//     total += mark;
// }
// if (total != 0) {
//     var average = total / 5;
//     var percentage = (total / 500) * 100;

//     console.log("Total marks = " + total);
//     console.log("Average Marks = " + average);
//     console.log("Percentage = " + percentage);
// }

//////////13-Write a program to input month number and print number of days in that month.

// var month = 1;
// var daysInMonth = [31,28,31,30,31,30,31,31,30,31,30,31];

// console.log("Days in Month: " + daysInMonth[month - 1]);

//////////14- Write a program to input marks of five subjects Physics, Chemistry, Biology, Mathematics and Computer , Find percentage and grade Percentage >= 90%: Grad A Percentage >= 80%: Grad B Percentage >= 70%: Grad C Percentage >= 60%: Grad D Percentage >= 40%: Grad E Percentage < 40%: Grad F.

// var physics = +prompt("Enter marks of Physics");
// var chemistry = +prompt("Enter marks of Chemistry");
// var biology = +prompt("Enter marks of Biology:");
// var mathematics = +prompt("Enter marks of Mathematics");
// var computer = +prompt("Enter marks of Computer");

// var total = physics + chemistry + biology + mathematics + computer;
// var percentage = (total / 500) * 100;
// var grade = "";
// if (percentage >= 90) {
//     grade = "A";
// } else if (percentage >= 80) {
//     grade = "B";
// } else if (percentage >= 70) {
//     grade = "C";
// } else if (percentage >= 60) {
//     grade = "D";
// } else if (percentage >= 40) {
//     grade = "E";
// } else {
//     grade = "F";
// }
// console.log("Percentage = " + percentage);
// console.log("Grade = " + grade);

//////////15- Write a program to print total number of days in month.

// var month = +prompt("Enter month number"); 
// var daysInMonth = [31,28,31,30,31,30,31,31,30,31,30,31];

// console.log("Days in Month: " + daysInMonth[month - 1]);


//////////16- Write a program to check whether an alphabet is vowel or consonant.

// var letter = prompt("Enter a letter:");

// if (letter === 'a' || letter === 'e' || letter === 'i' || letter === 'o' || letter === 'u') {
//     console.log(letter + " is a Vowel");
// } else {
//     console.log(letter + " is a Consonant");
// }

//////////17- Write a program to find maximum between two numbers.

// var num1 = +prompt("Enter the first number:");
// var num2 = +prompt("Enter the second number:");

// if (num1 > num2) {
//     console.log("Maximum number is: " + num1);
// } else if (num2 > num1) {
//     console.log("Maximum number is: " + num2);
// } else {
//     console.log("Both numbers are equal: " + num1);
// }

//////////18- Write a program to check whether a number is even or odd.

// var num = +prompt("Enter a number:");

// if (num % 2 === 0) {
//     console.log(num + " is Even");
// } else {
//     console.log(num + " is Odd");
// }

//////////19- Write a program to check whether a number is positive or negative or zero.

// var num = +prompt("Enter a number");

// if (num > 0) {
//     console.log(num + " is Positive");
// } else if (num < 0) {
//     console.log(num + " is Negative");
// } else {
//     console.log("The number is Zero");
// }

//////////20- Write a program to create Simple Calculator.

//  var num1 = parseFloat(prompt("Enter the first number:"));
//  var op = prompt("Enter the operation (+ or -):");
//  var num2 = parseFloat(prompt("Enter the second number:"));

//  var result;

//  if (op === "+") {
//     result = num1 + num2;
//  } else if (op === "-") {
//      result = num1 - num2;
//  } else {
//      result = "Invalid operation!";
//  }

//  alert("Result: " + result);