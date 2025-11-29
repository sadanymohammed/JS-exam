



//! 1. Convert the string "123" to a number and add 7. (0.5 Grade)
//* • Output Example: 130

let num = Number("123");
let result = num + 7;
console.log(result);

// *************************************************************

//! 2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
//* • Input Example: 0
//* • Output Example: "Invalid"

let number = 0;
if (!number) {
  console.log("Invalid");
} else{
  console.log(number);
}


// *************************************************************
//! 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
//* • Output Example:1, 3, 5, 7, 9

for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue;
  }
  console.log(i);
}

// *************************************************************

//! 4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
//* • Input Example: [1, 2, 3, 4, 5]
//* • Output Example: [2,4]

const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers);

// *************************************************************
//! 5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
//* • Input Example: [1, 2, 3], [4, 5, 6]
//* • Output Example: [1, 2, 3, 4, 5, 6]

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const mergedArray = [...arr1, ...arr2];
console.log(mergedArray);

//*************************************************************
//! 6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
//* • Input Example: 2
//* • Output Example: “Monday”

const day = 2;
let dayOfWeek;

switch (day) {
  case 1:
    dayOfWeek = "Sunday";
    break;
  case 2:
    dayOfWeek = "Monday";
    break;
  case 3:
    dayOfWeek = "Tuesday";
    break;
  case 4:
    dayOfWeek = "Wednesday";
    break;
  case 5:
    dayOfWeek = "Thursday";
    break;
  case 6:
    dayOfWeek = "Friday";
    break;
  case 7:
    dayOfWeek = "Saturday";
    break;
  default:
    dayOfWeek = "Invalid day";
}

console.log(dayOfWeek);

// *************************************************************

//! 7. Create an array of strings and return their lengths using map method (0.5 Grade)
//* • Input: ["a", "ab", "abc"]
//* • Output Example: [1, 2, 3]

const strings = ["a", "ab", "abc"];
const lengths = strings.map(str => str.length);
console.log(lengths);

// *************************************************************

//! 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
//* • Input Example: 15
//* • Output Example: “Divisible by both”

function isDivided(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  } else {
    return "Not divisible by both";
  }
}

// *************************************************************

//! 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
//* • Input Example: 5
//* • Output Example: 25

const square = num => num * num;
console.log(square(5));

// *************************************************************

//! 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
//* • Input Example: const person = {name: 'John', age: 25}
//* • Output Example: 'John is 25 years old'

const person = {name: 'John', age: 25};
const {name, age} = person;
console.log(`${name} is ${age} years old`);

//***********************************************************
//! 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
//* • Input Example: 1, 2, 3, 4, 5
//* • Output Example: 15

function sum(...numbers){
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}
console.log(sum(1, 2, 3, 4, 5));

//^ with raduce for more short 😅
/*
const sum = (...numbers) => numbers.reduce((total, num) => total + num, 0);
console.log(sum(1, 2, 3, 4, 5));
*/

//********************************************************** 


//! 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
//* • Output Example: “Success”


function success(){
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  })
}

success().then((result) => {
  console.log(result);
});

//**********************************************************
//! 13. Write a function to find the largest number in an array. (0.5 Grade)
//* • Input Example: [1, 3, 7, 2, 4]
//* • Output Example: 7

const arr = [1, 3, 7, 2, 4];
const largest = Math.max(...arr);
console.log(largest);

//**********************************************************

//! 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
//* • Input Example: name: "John", age: 30}
//* • Output Example: ["name", "age"]

function getKeys(obj) {
  return Object.keys(obj);
}

const person2 = { name: "John", age: 30 };
console.log(getKeys(person2)); // ["name", "age"]


//**********************************************************

//! 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
//* • Input: "The quick brown fox"
//* • Output: ["The", "quick", "brown", "fox"]

function splitString(str) {
  return str.split(" ");
}

console.log(splitString("The quick brown fox"));

//! ************************************************************************************************************
//^ Part 2: Essay Questions (2.5 Grade):
//! 1. What is the difference between forEach and for...of? When would you use each? (0.5 Grade)

//forEach:
// بستخدمها مع الاراي بس ويشغل لكل عنصر في الاراي ومينفعش استخدم break ومينفعش استخدم continue لايقافها
 
//for...of:
// بتشتغل مع اي iterable زي الاراي او الاسترينج وعادي بتوقفها ب braek وبتوقفها ب continue

//**********************************************************
//! 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)

// Hoisting:
// هي عملية رفع التعريفات لفوق الscope قبل التنفيذ 
/*
var = بيتعرف وبيتعين undefined علشان مخدش لسه قيمة
let&const = يتعرفو بس ميشتغلوش ولو حاولت تستخدمهم قبل ما توصلهم قيمة هيحصل ايرور ووقتها بندخل علي TDZ 👇🏻👇🏻
*/ 
console.log(a); // undefined 
var a = 5;



// TDZ:
// الوقت اللي لسه مشتغلش فيه المتغير واستخدامه بيعمل ايرور

console.log(b); // ReferenceError: b is not defined
let b = 10;

//**********************************************************

//! 3. What are the main differences between == and ===? (0.5 Grade)

// == بيقارن بعد تحويل الانواع ممكن يرجع true حتي لو النوع مختلف 
// === : بيقارن القيمة والنوع مع بعض ومش بيعمل اي تحويل وف الغالب بنستخدمه

//**********************************************************

//! 4. Explain how try-catch works and why it is important in async operations. (0.5 Grade)

// try : جرب الكود
//catch : لو حصل خطا اعمل حاجة معاه
//مهم ليه في async علشان تمنع توقف البرنامج وقت الفشل

//**********************************************************

//! 5. What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)

//Type Conversion : بنحول الانواع يدوي 
// تحويل رقم لاسترينج
/*
let num = 10;
let str = String(num);
console.log(str); // "10"
console.log(typeof str); // "string"

// تحويل سترينج لرقم
let str2 = "20";
let num2 = Number(str2);
console.log(num2); // 20
console.log(typeof num2); // "number"
*/


//Coercion : بنحول الانواع تلقائي 
console.log("5" + 5); 
console.log("10" - 2);

// يعني الconversion تحويل صريح باستخدام فنكشنز او ميثودز جاهزة 
// والcoercion تحويل تلقائي اثناء المقارنات او العمليات

//**********************************************************
