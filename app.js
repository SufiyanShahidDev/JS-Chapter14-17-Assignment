
// Answer1
var array = [];

// Answer2
var name = Array();

// Answer3
var friends = ["Arham", "Ali", "Ahmed"];

console.log(friends);

// Answer4
var numbers = [24, 27, 22];

console.log(numbers);

// Answer5
var boolean = [true, false];

console.log(boolean);

// Answer6
var mixedArray = ["Arham", true, 24];

console.log(mixedArray);

// Answer7

var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

console.log("Qualifications in Pakistan:");
console.log(qualifications);

// Answer8
var studentNames = ["Ali", "Arham", "Ahmed"];
var studentScores = [400, 350, 450];
var totalMarks = 500;

// Calculate percentages
var percentage1 = (studentScores[0] / totalMarks) * 100;
var percentage2 = (studentScores[1] / totalMarks) * 100;
var percentage3 = (studentScores[2] / totalMarks) * 100;

console.log(studentNames[0] + " scored " + studentScores[0] + " marks. Percentage: " + percentage1 + "%");
console.log(studentNames[1] + " scored " + studentScores[1] + " marks. Percentage: " + percentage2 + "%");
console.log(studentNames[2] + " scored " + studentScores[2] + " marks. Percentage: " + percentage3 + "%");
console.log("==========================================");

// Answer9

// // default color names
// var colors = ["Red", "Green", "Blue", "Yellow"];
// console.log("Original colors:", colors);

// // (a) Add color to the beginning
// var addBeginning = prompt("Which color do you want to add to the beginning?");
// colors.unshift(addBeginning);
// console.log("After adding color to the beginning:", colors);

// // (b) Add color to the end
// var addEnd = prompt("Which color do you want to add to the end?");
// colors.push(addEnd);
// console.log("After adding color to the end:", colors);

// // (c) Add two more colors to the beginning
// colors.unshift("Orange", "Purple");
// console.log("After adding two more colors to the beginning:", colors);

// // (d) Delete the first color
// colors.shift();
// console.log("After deleting the first color:", colors);

// // (e) Delete the last color
// colors.pop();
// console.log("After deleting the last color:", colors);

// // (f) Add color according to user defined place
// var indexToAdd = +prompt("At which index do you want to add a color?");
// var colorToAdd = prompt("Which color do you want to add?");
// colors.splice(indexToAdd, 0, colorToAdd);
// console.log("After adding color at index " + indexToAdd + ":", colors);

// // (g) Delete colors according to user defined place
// var indexToDelete = +prompt("At which index do you want to delete color(s)?");
// var numToDelete = +prompt("How many colors do you want to delete?");
// colors.splice(indexToDelete, numToDelete);
// console.log("After deleting colors from index " + indexToDelete + ":", colors);

// // Final message
// alert("Check the console to see the color list updates step by step!");

// Answer10
// // student scores
// var studentScores = [320, 230, 480, 120];

// // original scores
// console.log("Scores of Students: " + studentScores);
// alert("Original Scores: " + studentScores);

// // Sort the array in ascending order
// studentScores.sort();

// // sorted scores
// console.log("Ordered Scores of Students: " + studentScores);
// alert("Ordered Scores: " + studentScores);

// Answer11
// // city names
// var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// console.log("Cities of Pakistan: " + cities);
// alert("Cities of Pakistan: " + cities);


// // Copy 3 elements
// var selectedCities = cities.slice(1, 4);

// // Display selected cities
// console.log("Selected Cities: " + selectedCities);
// alert("Selected Cities: " + selectedCities);

// // Answer12
// var arr = ["This ", " is ", " my ", " cat"];

// // Create a single string using join()
// var singleString = arr.join("");

// console.log(singleString);
// alert("The joined string is: " + singleString);

// Answer13
// var items = [];

// // Store values one by one
// items[0] = "first";
// items[1] = "second";
// items[2] = "third";
// items[3] = "fourth";

// // stored in a FIFO Structure
// var firstItem = items[0];
// var secondItem = items[1];
// var thirdItem = items[2];
// var fourthItem = items[3];

// console.log("Items in FIFO order:");
// console.log(firstItem);   
// console.log(secondItem);  
// console.log(thirdItem);   
// console.log(fourthItem);  

// Answer14
var items = [];

// Store values one by one
items[0] = "first";
items[1] = "second";
items[2] = "third";
items[3] = "fourth";

// Stored in a LIFO structure
var firstOut = items[3];
var secondOut = items[2];
var thirdOut = items[1];
var fourthOut = items[0];

console.log("Items in LIFO order:");
console.log(firstOut); 
console.log(secondOut);
console.log(thirdOut); 
console.log(fourthOut);

// Answer15
// Store phone manufacturers in an array
var phoneManufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

// It is not a Dropdown but I have tried to display it in similar manner
console.log("Select a Phone Manufacturer:");
console.log("1. " + phoneManufacturers[0]);
console.log("2. " + phoneManufacturers[1]);
console.log("3. " + phoneManufacturers[2]);
console.log("4. " + phoneManufacturers[3]);
console.log("5. " + phoneManufacturers[4]);
console.log("6. " + phoneManufacturers[5]);

// chapter 17 Answer1
var multiArray = [ [], [], [] ];
console.log(multiArray);

// chapter 17 Answer1
var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];

console.log(matrix);