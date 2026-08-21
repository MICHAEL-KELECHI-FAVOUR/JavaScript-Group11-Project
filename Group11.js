/* Activity 1 
Part 1

Question 1
The variable helps store the user's name that could be used for later without having to repeat the stored name but rather use the variable 

Question 2
console.log is usually used for testing code, debugging and seeing the program your writing
alerts() are used for pop up message to the user
prompts() are used to require information from the user
confirm() are used to confirm a certain response from the user on options like yes/no

Question 3
Declearing a variabe with let can be reasigned while const can't be reasigned. 
The reason a programmer would insist on using const instead of let is because there are variables that needs not to be changed hence using const because it can't be reused or reasigned is the best practice.

Question 4
A programming language needs different data type because data comes in diverse forms and therfore needs to be represented adequately, hence one data type can't do that. 

Question 5
If two people on our team pick diffrent variable names for the same piece of information, it will result to diffrent entities because javascript is case sensitive
*/

/* PART 2: Predict the output */

/* Snippet A */
let age = 25
console.log(age)

age = "twenty-five"
console.log(age)
/* The output is 25 & twenty-five */

/* Snippet B */
const isRaining = true
console.log("Is it raining?" + isRaining) 
/* The output is Is it raining?true

/* Snippet C */
let favoriteNumber;
console.log(favoriteNumber)
/* The output is undefined */

/* PART 3: Debugging challenge */

let userName = "Amara"
console.log(username)
/* The problem is the inconsistency in the letter case of the variable, using username instead of userName */

/* The fixed version below */
let userName = "Amara"
console.log(userName)

const favoriteColor = "blue"
console.log(favoriteColor)
/* The above code works just fine but when there is a wrong code before it, javaScript stops at wrong one and not get to this one*/

/* PART 4: Collaborative Technical Challenge */

let name = prompt("what is your name")
let age = Number(prompt("How old are you"))
let getHobby = prompt("What is your hobby")
let birthYear = 2026 - age

alert("Welcome"+ " " + name + " " + "you were born in" +" " + birthYear + " " + "and you like" + " " + getHobby)

/* getHobby is used because it depicts the type of information that is requiered from the user */

//* ACTIVITY 2: BUILDING SENTENCES WITH CODE *//

/* PART 1 */

/* Question 1 */
/* + maths is used to sum numbers while + operator is used for joining strings */
/* javaScript decides by detecting the data type, either adding two numbers, two strings or one number and one string */

/* Question 2 */
/*Template literals is easier for us to read because it is simple and does not involve a lot of + signs and a lot of quotation marks which makes the code messy. Using template literals makes code simple and neat*/

/* Question 3 */
/* The output will be 55, because the both are not numbers, so javaScript will add it side by side */

/* Question 4 */
/* Because regular quotes are already in use and the backticks were introduced to modren javaScript with more features */

/* PART 2: Predict the output */

/* Snippet A */
let a = 10;
let b = "5";

console.log(a + b);
console.log(a - b);
/* The output will be 105 and 5*/

/* Snippet B */
let price = 20
let quantity = 3

console.log(`Total cost: $${price * quantity}`)
/* The output will be $60 */

/* Snippet C */
let x = 4
let y = 2
console.log("Result: " + x + y)
console.log("Result: " + (x + y)) 
/* The output will be Result: 42 and Result: 6 */

/* PART 3: Debugging challenge */

 let firstName = "Tunde"
let lastName = "Okafor"
let fullName = firstName + " " + lastName
console.log("Welcome, " + fullName + "!") 

/* The error of the above code is the omitted + before the lastName in fullName variable and the small letter n in the console.log fullName */

let itemPrice = "15"
let total = itemPrice + 5
console.log(`Your total is $${total}`) 

/* The error of the above code is having the itemPrice in a string instead of a number, thereby adding the itemPrice and 5 side by side. */

/* PART 4: Collaborative Technical Challenge */

 let itemName = prompt("What item did you purchse")
let priceOfItem = Number(prompt("How much does it cost"))
let numberOfItem = prompt("How many items did you buy")
let totalmoneyspent = priceOfItem * numberOfItem
let discountCode = 200
let discountPrice = totalmoneyspent - discountCode

alert(`item: ${itemName}, \n price: ${priceOfItem}, \n Quantity: ${numberOfItem} \n you spent: $${totalmoneyspent} \n Your discount code is ${discountCode} \n total money paid ${discountPrice}`) 

//ACTIVITY 3: The Type Detective Agency
//Part 1: 

//Question 1
/* 
1. It can cause a problem because it cannot allow mathematical expression to be carried out, since its seeing everything as a string. This can be fixed by passing the code through Number(), parseInt(), and parseFloat().

Question 2
2. The Number() converts a string-number value to a number, parseInt() parses a string and returns an integer while parsefloat() parses a string and returns a floatng-piont number. Yes, we'd prefer the parsefloat in a situation where the decimal number needs to be preserved.

Question 3
.toUpperCase() when called on a variable does not change the original variable but rather changes the value while the variable remains the same. 
let z = "John"
let m = z.toUpperCase()
console.log(m)
console.log(z)

Question 4
It needs to check the length of a string because it depends on what the programmer wants to do with the lenth of a string.

Question 5
A situation of data collection of number of consumers of a particular product per week, converting the data in string to number in other to be able to calculate the data for the month or the year.
*/

//Part: 2 Predict the output

//Snippet A
let input = "42"
let converted = Number(input);
console.log(input + 8);
console.log(converted + 8); 
// The output will be 428 for input+8 while 50 for converted+8

//Snippet B
let name = "  Chidinma  "
console.log(name.trim());
console.log(name.length); 
//The output is Chidinma

//Snippet C
let word = "javascript"
console.log(word.toUpperCase());
console.log(word); 
//The output is JAVASCRIPT for the .toUpperCase while javascript for the word

//Part 3: Debugging Challenge
//1
let userAge = Number(prompt("Enter your age"))
let nextYearAge = userAge + 1;
console.log("Next year you will be " + " " + nextYearAge) 
// The problems debugged are, first the colon after the enter your age, secondly the absent of number before the prompt to enable calculation, thirdly the inconsistency in the case of the nextYearAge variable.

//2
let city = "lagos"
console.log(city.toUpperCase()); 
// The problem debugged is the capital case of the T in the .toUpperCase which disrupts the syntax of it being a function.

//Part 4: Collaborative Technical Challenge
 let firstName = prompt("What is your first name")
 let favoriteNumber = parseInt(prompt("What is your favorite number"))
 let lowercaseFirstName = firstName.toLowerCase()
 let trimmedName = lowercaseFirstName.trim()
 let userName = `name:${trimmedName},number:${favoriteNumber}`
 alert(userName) 

 // ACTIVITY 4: TEXTS AND NUMBERS
 //Part 1: Group Discussion

 /* 
 Question 1 
A program needs math.random to generate random numbers, and it is used by programs that requires generation of codes or random numbers, such as bank & electricity tokens.

Question 2
Includes Method because it returns true if the string contains the specified value

Question 3
slice method removes parts of the string based on the index position while spilt method turns a single string into an array of substrings using a delimiter.
 */

//Part 2: Predict the output
//Snippet A
console.log(Math.round(4.5));
console.log(Math.floor(4.9));
console.log(Math.ceil(4.1)); 
//The out put will be 5 for Math round because because it round off to a whole number as long as the number is up to 5, then 4 for Math floor because it rounds down any number after the decimal even if its up 5 and above, and lastly 5 for the Math.ceil because it rounds up any number after the decimal, even as low as 1.

//Snippet B
 let phrase = "I love JavaScript";
console.log(phrase.includes("love"))
console.log(phrase.split(" ")); 
//The output will print true and 'I', 'love', 'Javascript'

//Snippet C 
let num = 7;
console.log(Math.max(num, 10, 3));
console.log(Math.min(num, 10, 3)); 
//The output will be 10 & 3 respectively

//Part: Debugging Challenge
//1
let score = 87.6;
let rounded = Math.round(score);
console.log("Rounded score:" + rounded); 
//The error is the omitting of the plus sign on console.log

//2
let sentence = "learning to code is fun"
let firstWord = sentence.split(" ")[0]
console.log(firstWord); 
// The error is the inconsistency of the W case of firstWord variable in the console.log

//Part 4: Collaborative Technical Challenge

 let studentFirstName = prompt("What is your first name")
 let studentNumericScore = parseInt(prompt("Input Your Numeric Score"))
 let uppercaseStudentFirstName = studentFirstName.toUpperCase()
 let trimmedName = uppercaseStudentFirstName.trim()
 let roundedScore = Math.round(studentNumericScore)
 let gradeRounder = `Name:${trimmedName},Score:${roundedScore}`
 alert(gradeRounder) 


//ACTIVITY 5: DECISION MAKERS

/* 
Question 1
What it means for a program to make a decision is the ability of the program to act based on a set guidlines of options. A real life example of a decision that could be written as if statement is the compilaton of students score and grades.

Question 2
= means equals to
== means equals to in value but not type
=== means strict equals to in value and type
Using a wrong equals sign can print possible wrong result as they all have different functions, which justifies when and which is to be used.

Question 3
No, more than one block can't run because javaScript runs from top to bottom.

Question 4
&& changes the way a condition behaves by having two true conditions 
II changes the way a condition behaves by having one true condition irrespective of the other being false
A full stack developer will have to learn frontend and backend.
A frontend developer can either style with vanilla CSS or Tailwind CSS.
*/

//Part 2:

//Snippet A

let temperature = 15
if (temperature > 30) {
    console.log("it is hot!");
} else if (temperature > 15) {
    console.log("it is warm");
} else {
    console.log("it's cool")
} 
//The output will be It's cool because the weather is less than 15

// Snippet B

let age = 20
let hasID = false;
if (age >= 18 && hasID) {
    console.log("You may enter.");
} else {
    console.log("Entry denied");
} 
// The code will print "Entry denied" because he is above 18 and hasID

//Snippet C

let password = "1234"
if (password === "0000") {
    console.log("password changed!")
} else {
    console.log("No change")
} 
//The output will be no change

//Part: 3 Debugging Challenge

let hour = 14;
if (hour < 12){
    console.log("Good Morning")
} else if (hour < 18) {
    console.log("Good Afternoon")
} else {
    console.log("Good evening!")
} 
// The error debugged is the closing brace if the if block

//Part 4: Collaborative Technical Challenge
 let movieAge = Number(prompt("What is your age"))
let day = prompt("Is It Weekday or Weekend")
if (day === "weekday") {
    alert(`Age:${movieAge}; Day:${day}\n Sorry No Discount`)
} else  {
    alert(`Age:${movieAge}; Day:${day} \n Congratulations You Have A Discount!`)
} 

//ACTIVITY 6 SHORTCUTS AND CHOICES
//Part 1
/* 
Question 1
Well based on what I've seen, ternary operator means the easier and simpler way of writing if/else 

const result = age >= 18 ? "Adult"  :  "Minor"
console.log(result);

Question 2
Yes a tenary operator can replace an if/else/else but only when nested.

Question 3
Ternary operator makes it harder to read when it has too many nested tenaries.
A case where there is much nested tenaries like school grades.
*/

//Part2: Predict the output
//Snippet A

 let score = 72 
let result = score >= 50 ? "Pass"  :  "Fail" ;
console.log(result); 
// The output will be Pass

//Snippet B
 let cartTotal = 0;
let message = cartTotal > 0 ? "Proceed to ckeckout"  :  "Your cart is empty";
console.log(message) 
//The output will be your cart is empty

//Snippet C
let stock = 5;
console.log(`Stock status: ${stock > 0 ? "Available" : "Out of stock"}`); 
// The output will be stock status: Available

//Part 3: Debugging Challenge
//1
let temperature = 28;
let feeling = temperature > 25 ? "hot"  :  "cold";
console.log(feeling) 
//The error it the omission of colon

//2
let isMember = true 
let discount = isMember ? 10  : 0;
console.log(`Discount: ${discount}%`) 
// The error debugged is the second back tick

//ACTIVITY 7: REPEAT AFTER ME
//Part:1 Group Discussion
/* 
Question 1
Because it allows the programmer to repeat a block of code multiple times without writing the same code over again.

Question 2
A for loop is used when you know how many times you want to repeat somthing then while loop continues runing as long as a specified condition is true.
we'd prefer for loop when we are certain and while when we are not certain.

Question 3
An infinite loop is a block of code that continues to run without the condition being met.
Missing break or exit command can cause one by accident
To debugg we'd look at the condition part

Question 4
The first place to check is the condition part

Question 5
Using while loop in daily brushing of teeth
let brushTeeth  = "morning"
while (brushTeeth == true) {
console.log("brush your teeth")
}
*/

//Part 2: Predict the output
//Snippet

for (let i = 1; i <= 5; i++) {
    console.log(i)
} 
//The output is 1 2 3 4 5

//Snippet B
let count = 3;
while (count > 0) {
console.log(`Countdown: ${count}`);
count--;
}
console.log("liftoff!"); 
//The output will be countdown:3 countdown:2 countdown:1 and liftoff

//Snippet C
for (let i = 0; i < 10; i = i +2) {
    console.log(i)
} 
//The output will be 0 2 4 6 8

//Part 3: Debugging Challenge
//1
let total = 0
for (let i = 1; i <= 5; i++) {
    total = total + i
}
console.log("Total:" + total);
// No error was debugged

//2 
let count = 5
while (count > 0, count--) {
    console.log(count)
}  
//The error is the omisssion of decrement operator which runs endless codes

//ACTIVITY 8: Reusable Machines
//Part 1:

/* 
Question 1
Vending machine is the function
Money and selection is the argument 
While the snack is the output of the code

Question 2
A paramenter acts as a placeholder for the input while the argument is the actual data that is inputed in the function.

Question 3
Because a function is reuseable, therefore reducing repetitive codes.

Question 4
When a function is decleard but not called, it will remain dormant until when called.

Question 5
Yes function can have more than one parameter.
when you call a function without providing all the argument, it will throw an error NaN.
*/

//Part 2: Predict the output
//Snippet A
function greet(name) {
    console.log("Hello," + name + "!");
}
greet("Ifeoma")
greet("David") 
//The output will be Hello,Ifeoma & Hello David

//Snippet B
function addNumbers(a, b) {
    console.log(a + b);
}
addNumbers(4, 7);
addNumbers(10); 
//The output will be 11 & NaN

//Snippet C 
function sayHi() {
    console.log("Hi there!");
}
console.log("Before calling function");
sayHi();
console.log("After calling function"); 
//The output will be Before calling function, Hi there!, and After calling function.

//part 3 Debugging challenge
//1 
 function calculateArea(length, width) {
    console.log(length * width)
} 
//The error is closing closing brace

//2 
function displayMessage(msg) {
    console.log(msg);
}
displayMessage("Area calculator ready");
calculateArea(5, 10); 
//The error is a mismatch in the function name

// Part 4: Collaborative Technical Challenge

function calculateTip (bill,tippercentage){
    let getTip = bill * (tippercentage/100)
    return getTip
}

let theTip = calculateTip(100,20)
console.log(theTip)

function formatedMessage (bill,thetip){
    const totalBill = bill + thetip
    console.log(`your tip is : $${theTip}\nyour bill is : $${bill}\ntotal amount to be paid is : $${totalBill}`)
}

formatedMessage(500,4)

function totalBill(bill,thetip){
    let sumTotal = bill + theTip
    return sumTotal
}

let totalToBePayed = totalBill(900,5)

function splitBill(totalToBePayed,numberOfPeople){
    let sharedBill = totalToBePayed/numberOfPeople
    console.log(sharedBill)
}

splitBill(900,2)

// ACTIVITY 9: FUNCTIONS EXPRESSIONS AND ARROW FUNCTIONS
// Part 1:

/* 
Question 1
Function can be anonymous when expression does not require a name. JavaScript knows when to run it because it has been decleared with a variable, example const add = function ()
The first one is called function declearation
The second one is anonymous function
The third one is an arrow function
But they all carry out the same operation

Question 2
Because of how simple the syntax is.
Arrow functions downside is that it must be defined before use, in essence it is not hoisted unlike the traditional function declearation.

Question 3
By calling it inside the console, when it is returned or as a function.

Question 4
The curly braces and the word "return" are removed because this is the syntax for the implicit arrow function that automatically returns the output of the program.
*/

//Part 2: Predict the Output
//Snippet A
const multiply = function (a, b) {
    return a * b;
}
 console.log(multiply(3, 4)); 
 //The Output will be 12

 //Snippet B 
 const double = num => num * 2;
 console.log(double(6));
 console.log(double(0)); 
 //The output will be 12 & 0 resectively

 //Snippet C
 const introduce = (name, age) => {
    console.log(`My name is ${name} and I am ${age} years old`)
 }
 introduce("Zainab", 22) 
 //The output will be My name is Zainab and I am 22 years old

 // Part 3: Debugging Challenge
 //1
  const greetUser = (name) => {
    console.log("Welcome" + name)
 }
greetUser("Emeka"); 
//The error debugged is the mismatch of variable called

//2 
const subtract = (a, b) => a - b 
console.log(subtract(10, 4)); 
//No Error Debugged

// Part 4: Collaborative Technical Challenge
//9

const convertToDecimal = percentage => percentage/100

console.log(convertToDecimal(25))

const rectangleArea = (length,breath) => length*breath

console.log(rectangleArea(4,9))


const celsiusToFahrinheit =(degreecelsius) => (degreecelsius * 1.8) + 32

console.log(celsiusToFahrinheit(100))

//ACTIVITY 10: BUILD-A-PROGRAM CHALLENGE
//Part 1:
 /* 
 Question 1
 The concpt we think connects to the most other concepts are Variables and data types, because every other concept makes use of it.

 Question 2
 JavaScript is like the engine of a car that puts it to motion, the body of the car which is the (html)and the styling of the body of the car, which is (CSS), so therefore JavaScript is now the engine that moves the body of the car. In other words it is the program that makes the web intractive.

Question 3
Breaking into small functions will help in debugging the code and it also enhances the readability of the code.

Question 4
That a bug might not neccessarily mean a huge line of codes that are wrong, but sometimes it is something as little as a comma, showing that nothing is insignificant no matter how small and hence should not be negleted.

Question 5
Conditional Statements & Functions = Feel most Confident
loops = Feels Shaky
 */

//Part 2: Predict the Output
//Snippet A
const getDiscount = (total) => total >= 100 ? total * 0.1 : 0;
let orderTotal = 120;
let discount = getDiscount(orderTotal);
console.log(`Discount: $${discount}`);
console.log(`Final total: $${orderTotal - discount}`); 
// The output would be $120 & $108 respectively

//Snippet B
function classifyNumbers(limit) {
    for (let i = 1; i <= limit; i++){
        console.log(i % 2 === 0 ? `$${i} is even` : `${i} is odd`);
    }
}
classifyNumbers(4); 
//The output will be 1 is ood, $2 is even, 3 is odd, $4 is even

//Snippet C 
const formatName = (name) => name.trim().toUpperCase();

let rawInput = " Kelechi ";
console.log(`Welcome, ${formatName(rawInput)}!`); 
//The outcome will be Welcome KELECHI!

//Part 4: Collaborative Technical Challenge
//10

let itemName = prompt("what is the item name")
let itemPrice = prompt("what is the item price")
let quantity = prompt ("what is the quantity")

convertedName = itemName.trim()
convertedPrice = parseFloat(itemPrice)
convertedQuuantity = parseInt(quantity)

const subTotal = (convertedPrice,convertedQuuantity) => convertedPrice * convertedQuuantity

let totalPrice = subTotal(convertedPrice,convertedQuuantity)

let freeShipping = totalPrice >=  100 ? "you are entitled to free shipping" : "sorry no free shipping"

let formattedReceipt = `RECEIPT\nitem name : ${itemName}\nprice : $${itemPrice}\nnumber of quantity : ${quantity}\ntotal amount paid : $${totalPrice}`
console.log(formattedReceipt)
alert (formattedReceipt)

