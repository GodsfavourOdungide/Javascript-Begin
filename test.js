//1

let walletBalance = 5000;

let foodAmount = 300;
let transportAmount = 500;
let expenses = foodAmount + transportAmount;

 walletBalance -= expenses;
console.log(walletBalance);


//2
let fullName = "Godsfavour Odungide";
let yearOfBirth = 2006;
let currentYear = 2026;

let age = currentYear - yearOfBirth;

console.log("My name is " + fullName + "." + " I am " + age + " years old.");

//3

let battery = 100;

if (battery >= 80) {
    console.log("battery full")
}
else if (battery <= 79 && 1){
     console.log("Battery medium")
}
else if (battery >= 40 && 1) { 
         console.log("Battery medium");
        
}

else {
    console.log("Battery low")
}

//4

let agee = 20;

let eligible = agee >= 18 ? "Can vote" : " Cannot Vote";
console.log(eligible);