//               WENESDAY CLASS
// single line comment

/*    
For Multi line Comment (comment remains hidden)

jbjbjbjbj

bjbjbjbjbjb

jbjbjbjbjb */

/* Javascript is a high level, object oriented, multi paradigm programming language


By high level, it means that we do not have to worry about complx stuff like memory managemennt

By Objec oriented we mean that javascript supporrs the use of objects, which ae collections of properties and methods thar can represent real world entities

Multi-paradigm means that javascript support various programming styles including procedural, objected oriented, and funtional programming, giving developers the flexibility in how they structure codes.


By Language we referring to a tppls that allos us to communicate instructions to a computer in a way that it will undertand and execute.




syntax are laid down rules



*/

// JS SYNTAX AND VARIABLE- rules that defines symbols combination

// STATEMENT- a single instuction in a program

//To link script, first type sc, then choose script.src then finally add script.css to the scr part

var age = 90;
console.log(age);

let fullName = "Nyetoro Ime";
console.log(fullName);

//Ways of Declaring Variables
//1. let
//2.const
//3.var

let greeting = "Hello";
let firstName = "James";
console.log(greeting, firstName);

//          THURSDAY CLASS

//Ways of declaring Variable
//1. let- blocked-scoped works with only {}
//2. cons- blocked-scoped works with only {}
//3. var- global-scoped works with both {} and outside it

function testVar() {
  if (true) {
    var x = 10;
  }
  console.log(x);
}
testVar();

// var can wor both inside the {} blocked-scope and outside
//e.g

function testVar() {
  if (true) {
    var x = 10;
    console.log(x);
  }
}
testVar();

function testLetConst() {
  if (true) {
    let y = 20;
    const z = 30;
    console.log(y, z);
  }
}
testLetConst();

//This won
//  function testLetConst() {
//     if (true) {
//         let y = 20;
//         const z = 30;

//     }
//    console.log(y ,z);
// }
//  testLetConst();

// Dynamic Typing

let javaScriptIsFun = true;
javaScriptIsFun = false;
console.log(javaScriptIsFun);

//DATA TYPES

//1.String

let myAge = " 600";
console.log(myAge);

let city = " Uyo";
console.log(typeof city);

//Alert

alert("hi");

//   ASSIGNMENT 1

let computerBrand = "DeLL";
computerBrand = "hp";
console.log(computerBrand);

let phoneBrand = "Redmi";
phoneBrand = "Iphone";
console.log(phoneBrand);

let score = 30;
score = 45;
console.log(score);

let menAreSmart = false;
menAreSmart = true;
console.log(menAreSmart);

let footballClub = "Man city";
footballClub = "Chelsea";
console.log(footballClub);

//ASSIGNMENT 2
let studentName = "Shakespeare";
let $age = 24;
let favouriteSubject = "Biology";
let graduate = true;
console.log(
  " My name is " +
    studentName +
    ". I am " +
    $age +
    "years old. " +
    "My favourite subject is " +
    favouriteSubject +
    ". Am I a Graduade: " +
    graduate +
    ".",
);

//    TUESDAY CLASS
//Numbers are  used to perform mathematical  operations in programming
let a = 20.7;
let b = 50;
let c = a + b;
console.log(c);

// Symbol used to perform mathematival operations are +, *, **, %, / etc.

//2. Boolean-bool
// This isused to compare data as either true or false. If the same or not

//Classwork

//three equals to === detects data type and determines if they are the same.
console.log(777 === "777");

//two equals to == does not detects data type and but check  if the values are the same.
console.log(777 == "777");

console.log(777 > 567);

console.log(500 < 1000);

let funds = 50;
let hasAccount = true;
if (funds >= 200 && hasAccount == true) {
  alert("This User can be a customer");
} else {
  alert("This User cannot be a customer");
}

//4. BigInt are very large values numbers

//5. Undefined

let jamesAge;
console.log(typeof jamesAge);

//==== OBJECTS DATA TYPES
// There are data types that hl more than two or mora values. They include:
//1. Arrays
//2. Objects

//==Arrays ==
//Remember Primitive
let color = "red";

//Object type- Array is known by the use of square bracket []

let colors = ["red", "blue", "green", "black", "purple"];
console.log(colors);

let numbers = [2, 4, 5, 9];
console.log(numbers);
//Numbers in array  are counted from 0,1,2,3,4,5,6 but you say they are 7 datas in the bracket

//To specify
console.log(numbers[0]);
console.log(numbers[2]);

//2. Objects are used to store collections of data in key-value pairs using {}
// Object is known by the use of colli bracket {}

const person = {
  name: "James",
  age: 120,
  isMarried: true,
  height: 6.7,
  eyeColor: "brown",
  hobbies: ["playing football", "cooking", "sleeping", "coding"],
};
console.log(person);
console.log(person.age);
console.log(person.hobbies);

let student = {
  name: "Delight",
  sex: "Male",
  favouriteMeals: ["chicken", "cassava", "meat pie"],
  height: 6.5,
};
console.log(student);
console.log(student.sex);

//Operators ase

//1. Addition
let x = 12;
let y = 8;
let subNum = x - y;
console.log(subNum);

//2. Substraction
let sub = 90 - 70;
console.log(sub);

//3. Multiplication
let multiNum = 5 * 7;
console.log(multiNum);

//4. Division (/)
let diviSum = 40 / 2;
console.log(diviSum);

//5. Modolus (%) -Operator divides number and returns the remainer as result
let modulus = 50 % 5;
console.log(modulus);

//This is 5 remainder 0, so console will show 0

//6. exponentiation (**) - raised to power a number 6^3 9^7
let pNum = 9 ** 7;
console.log(pNum);

let yNum = 5 ** 5;
console.log(yNum);

//Classwork

let dNumb = 30 / 5;
console.log(dNumb);

//7 Increment (++)

//Each incNum++; added will add 1 to the number
let incNum = 20;
incNum++;
incNum++;
incNum++;
console.log(incNum);

// Each increment(); indicates an increase by 1. That is one will be added
let inc_num = 20;
function increment() {
  console.log(inc_num);
  inc_num++;
}
increment();
increment();

// Adding any number
// += is used to add a specific number

let bigNum = 20;
bigNum += 2;
console.log(bigNum);

//8 Decrement (--) Decreases by 1
let decNum = 20;
decNum--;
console.log(decNum);

//Decreases any amount added e.g 4
let dec_num = 20;
dec_num -= 4;
console.log(dec_num);

let dataNum = 100;
dataNum -= 50;
console.log(dataNum);

let data_Num = 100;
data_Num /= 2;
console.log(data_Num); // answer is 50

//Assignment operators
// Assignment operator are symbols that assign values to variable
//=. +=,  -=, *=, /= and %=

let ca = 5;
//console.log(a);
ca += 3; // is the same as ca = ca + 3
console.log(ca);

let str = "Hello";
str += " World!";
alert(str);
console.log(str);

let z = 30;
z -= 10;
console.log(z);

let da = 20;
da /= 10;
console.log(da); //2

let aa = 20;
aa *= 10;
console.log(aa); //200

let wa = 30;
wa %= 2;
console.log(wa); // 900

let ex = 7;
ex **= 2;
console.log(ex); //

//Assignment

//1 create  an array of 5 of your favourite food type and log it to the console
// 2 create an object of a car with 4 different properties and log it to the console
// 2a create log each of the properties to the console
// 3 create 5 variable of different data type and log them to the console
// 4 create a variable called myName and assign it your na,me, log the data type to the console
// 5 create 5 variables and use different arithmetic operators to perform op[erations on them. Log the results to the console.
// create a variable score = 10.  Log the result of score after performing each assignment operations on it. ( +=, -=, *=, /=, %=, **=)
