document.write("<h3>CHAPTER 5</h3> <br><br>")
// Q1
var a =4
var b =6
var sum =10
document.write("Sum  of " + a + " and " + b + " is " + sum + "<br> <br>") ; 
// Q2a
var d=9
var e=6
var f=d-e
document.write("9 minus 6 equals "+f+ "<br> <br>" )
// // Q2b
var m=5
var n=3
var o=m*n
document.write("5 multiplies 3 equals "+o+  "<br> <br>" )
// // Q2c
var p=15
var q=3
var r=p/q
document.write("15 divides 3 equals "+r+  "<br> <br>" )
// // Q2d
var x=13
var y=2
var z=x%y
document.write("x modulus y equals "+z+  "<br> <br>" )
// // Q3a
var num
// Q3b 
document.write("value after declaration is " +num+ "<br> <br>")
// // Q3c
var num = 8
// // Q3d
document.write("initial value is  " +num+ "<br><br>")
// // Q3e
 num++
// // Q3f
document.write( " value after increment is " +num+ "<br> <br>" )
// // Q3g
var num= 9
var s= 7
var add=num + s
// Q3h
document.write(" the sum of " + num+ " and "+s+ " is " +add+ "<br> <br>" )
// Q3i
add--
// Q3j
document.write(" the value after decrement is " +add+ "<br> <br>" )
// Q3k
var add=15
var rem=3
var ans=add%rem
// Q3l
document.write("the reminder is " +ans+ "<br> <br><br>")
// Q4
var cost=600
var tickets=5
var total=cost*tickets
document.write("the total cost of buying 5 tickets to a movie is " +total+ " pkr <br> <br>")
// Q5
var table=5
document.write("TABLE OF " +table+ "<br><br>")
for ( var i= 1;i<=10;i++){
    document.write(+table+ " x " +i+ " = "+table*i+ "<br> <br>")
}
// Q6a
document.write("TEMPERATURE CONVERSION <br> <br>")
var celcius=35
// Q6b
var farenheit=(celcius * 9/5) +32
document.write(+celcius+ " 'C is " +farenheit+ "'F <br><br>" )
var celcius=35
// Q6c
var farenheit=40
// Q6d
var celcius=(farenheit-32)*5/9
document.write(+farenheit+ " 'F is " +celcius+ "'C <br><br>" )
// Q7
document.write("SHOPPING CART <br><br>")
// Q7a
var shoes=2000
document.write("The price of item 1 is " +shoes+ "<br>")
// Q7b
var bags=5000
document.write("The price of item 2 is " +bags+ "<br>")
// Q7c
var shoesquantity=2
document.write("The Ordered quantity of item 1 is " +shoesquantity+ "<br>")
// Q7d
var bagsquantity=3
document.write("The Ordered quantity of item 1 is " +bagsquantity+ "<br>")
// Q7e
var charges=150
document.write("Shipping Charges of items are  " +charges+ "<br><br>")
// Q7f
var bill=7150
document.write("The total cost of your order is  "+bill+ "<br> <br>")
// Q8a
document.write("MARKSHEET <br> <br>")
var max=425
document.write("Max Marks : " +max+ "<br>")
// Q8b
var obt=386
document.write("Obtained Marks :  " +obt+ "<br>")
// Q8c
var percent=(obt/max)*100
document.write("Percentage : " +percent+ "<br><br>")
// Q9
document.write("CURRENCY IN PKR <br><br>")
var currency=(10*104.80)+(25*28)
document.write("The Total Currency In Pkr is " +currency+ "<br><br><br>")
// Q10
var age=((6+5)*10)/2
document.write("The result is "+age+ "<br><br>")
// Q11
document.write("AGE CALCULATOR<br><br>")
// Q11a
var current=2026
document.write("Current Year: " +current+ "<br>")
// Q11b
var birth=2002
document.write("Birth Year: " +birth+ "<br>")
// Q11c
var ages=current-birth
document.write("Your Age: " +ages+ "<br><br><br>")
// Q12a
document.write("THE PROPERTIES OF A CIRCLE <br><br>")
var radius=25
// Q12b
var circum=2*3.142*radius
var area=3.142*radius*radius
document.write("The radius of a circle is "+radius+ " cm <br>")
document.write("The circumference of a circle is "+circum+ " cm <br>")
document.write("The area of a circle is "+area+ " cm <br><br><br>")
// Q13a
document.write("THE LIFETIME SUPPLY CALCULATOR<br><br>")
document.write("Favourite Snack : Kitkat <br>")
// Q13b
var currentage=24
document.write("Current Age  : " +currentage+"<br>")
// Q13c
var maxage=75
document.write("Maximum Age : " +maxage+"<br>")
// Q13d
var perday=3
document.write("Amount of snack per day : " +perday+"<br>")
// Q13e
var totalsnack=(maxage-currentage)*perday
document.write("You will need  " +totalsnack+ " kitkat to last you until the ripe old age of "+maxage+ "<br><br><br>")
// CHAPTER 6
document.write("<h3>CHAPTER 6(MATH EXPRESSION II) </h3><br><br>")
// Q1
document.write("The answer is x++ <br><br>")
// Q2
document.write("The fastest way to reduce the value is x--  <br><br>")
// Q3
var x=50
var y=x++
document.write("The value of y is "+y+ "<br><br>")
// Q4
var y=50
var z=--y
document.write("The value of z is "+y+ "<br><br>")
// Q5
var num=5
var newnum=num--
document.write("Original value of num after decrement "+num+ "<br>")
document.write("Value assigned to newNum is "+newnum+ "<br><br>")
// Q6
var value=8
var newvalue=value++
document.write("Original value of value after increment "+value+ "<br>")
document.write("Value assigned to newValue is "+newvalue+ "<br><br>")
// Q7
var num=7
var newnum=num++
document.write("The new value is  "+num+ "<br><br><br>")
// CHAPTER 7
document.write("<h3>CHAPTER 7 (MATH EXPRESSION III)</h3> <br><br>")
// Q1
var calculatednum=2+(2*6)
document.write("The value is "+calculatednum+ "<br><br>")
// Q2
var calculatednum=(2+2)*6
document.write("The value is "+calculatednum+ "<br><br>")
// Q3
var calculatednum=(2+2)*(6+2)
document.write("The value is "+calculatednum+ "<br><br>")
// Q4
var calculatednum=((2+2)*4)+2
document.write("The value is "+calculatednum+ "<br><br>")
// Q5
var calculatednum=(2+2)*(4+10)
document.write("The value is "+calculatednum+ "<br><br>")
// Q6
var calculatednum=2+(2*4)+10
document.write("The value is "+calculatednum+ "<br><br>")
// Q7
var calculatednum=(4/2)*4
document.write("The value is "+calculatednum+ "<br><br><br>")
// CHAPTER 8
document.write("<h3>CHAPTER 8(CONTATENATING TEXT WITH STRINGS) </h3><br><br>")
// Q1
var a="2"
var b="2"
var c=a+b
document.write("the value is  "+c+ "<br><br>")
// Q2
var a="Hello"
var b="Kitty"
var c=a+b
document.write("the value is  "+c+ "<br><br>")
//  Q3
var a="33"
var b=3
var c=a+b
document.write("the value is  "+c+ "<br><br>")
// Q4
var a="Pakistan"
var b="Zindabad"
var c=a+b
document.write("the value is  "+c+ "<br><br>")
// Q5
var a="25"
var b="6"
var c=a+b
document.write("the value is  "+c+ "<br><br>")
// Q2
var a="Muntaha"
var b="Sohail"
var c=a+b
document.write("the value is  "+c+ "<br><br><br>")
// CHAPTER 9
document.write("<h3>CHAPTER 9(PROMPTS)</h3><br><br>")
//Q1
var myname=prompt("Enter First Name")
alert(myname);
// Q2
var country=prompt("Country?","China")
alert(country);
// Q3
var yourname=prompt("Enter Your Name")
// Q4
var food=prompt("Your Favourite Food?","pizza")
alert(food);
// Q5
var place="what's your favourite place?"
var response="Makkah"
var a=prompt(place,response);
//
var colour=prompt("your favourite colour?","blue" , "<br><br><br>")
//CHPTER 6-9
document.write("<h3>CHAPTER 6-9 </h3><br><br>")
// Q1
var x=10
document.write("the value of x is  "+x+ "<br>")
document.write("...................................<br><br>")
document.write("the value of ++x is : "+(++x)+ "<br>")
document.write("Now the value of x is :  " +x+ "<br><br><br>")
document.write("the value of x++ is : " +(x++)+ "<br>")
document.write("Now the value of x is :  " +x+ "<br><br><br>")
document.write("the value of --x is : "+(--x)+ "<br>")
document.write("Now the value of x is :  " +x+ "<br><br><br>")
document.write("the value of x-- is : "+(x--)+ "<br>")
document.write("Now the value of x is :  " +x+ "<br><br><br>")
// Q2
var a=2
var b=1
var result=--a - --b + ++b + b--
document.write("--a ; 1 <br>")
document.write("--a - --b ; 1-0 <br>")
document.write("--a - --b + ++b ; 1-0+1 <br>")
document.write("--a - --b + ++b + b-- ; 1-0+1+1 <br><br>")
document.write("a = 1 <br><br>")
document.write("b = 0 <br><br>")
document.write("Result = 3 <br><br><br>")
// Q3
var input=prompt("Enter Your Name")
alert("Hello "+ input)
// Q5
var input=prompt("Enter Number" , "5 ")
if (input=5) {
    for ( var i= 1;i<=10;i++){
    document.write(+table+ " x " +i+ " = "+table*i+ "<br> <br>")
}
}
// Q6
var sub1=prompt("Enter Subject 1 " ,"English")
var obt1=+prompt("Obtained Marks for English"  ,"63")
var sub2=prompt("Enter Subject 2" ,"Urdu")
var obt2=+prompt("Obtained Marks for  Urdu ","67")
var sub3=prompt("Enter Subject 3 ", "Maths")
var obt3=+prompt("Obtained Marks for Maths " , "72")
var ObtainedMarks1=63 
var ObtainedMarks2=67 
var ObtainedMarks3=72 
var maxMarkspersub= 75          
var TotalMarks= maxMarkspersub*3
var ObtainedMarks=ObtainedMarks1+ ObtainedMarks2 + ObtainedMarks3
var Percentage=(ObtainedMarks/TotalMarks)*100
document.write("Obtained Marks for English : " +ObtainedMarks1+ "<br>")
document.write("Obtained Marks for Urdu : " +ObtainedMarks2+ "<br>")
document.write("Obtained Marks for Maths : " +ObtainedMarks3+ "<br>")
document.write("Percentage : "+Percentage+"<br><br><br>")
document.write("<h3>CHAPTER 9-11</h3> <br>")
// // Q1
var city=prompt("Enter Your City Name")
if (city==="karachi") {
    alert("Welcome To City Of Lights")
}
// Q2
var gender=prompt("Enter Your Gender ")
if (gender==="male") {
    alert("Good Morning ! Sir")
}
if (gender==="female") {
    alert("Good Morning! Maam ")
}
//Q3
var traffic=prompt("Enter Colour Of Traffic Signal")
if (traffic==="red") {
    alert("Must Stop")
}
if (traffic==="yellow") {
    alert("Ready To Move")
}
if (traffic==="green") {
    alert("Move Now")
}
// Q4
var fuel=prompt("Enter Remaining Fuel In Car")
if (fuel<0.25) {
    alert("Please Refill The Fuel In Your Car")
}
// Q5a
 var a = 4;
if (++a === 5){
alert("given condition for variable a is true");
}
document.writeln("Alert is Displayed <br>")
// Q5b
 var b = 82;
if (b++ === 83){
alert("given condition for variable b is true");
}
document.writeln("Alert is not  Displayed <br>")
// Q5c
var c = 12;
if (c++ === 13){
alert("condition 1 is true");
}
document.writeln("Alert is  not Displayed <br>")
if (c === 13){
alert("condition 2 is true");
}
document.writeln("Alert is Displayed <br>")
if (++c < 14){
alert("condition 3 is true");
}
document.writeln("Alert is  not Displayed <br>")
if(c === 14){
alert("condition 4 is true");
}
document.writeln("Alert is Displayed <br>")
// Q5d
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
alert("The cost equals");
}
document.writeln("Alert is Displayed <br>")
// Q5e
if (true){
alert("True");
}
if (false){
alert("False");
}
document.writeln("Alert is Displayed <br>")
// Q5f
 if("car" < "cat"){
alert("car is smaller than cat");
}
document.writeln("Alert is Displayed <br><br>")
Q6
var subject1 = +prompt("Enter marks of subject1 ", "63")
var subject2 = +prompt("Enter marks of subject2 ", "60")
var subject3 = +prompt("Enter marks of subject3 " , "70")
var TotalMarks = +prompt("Enter Total Marks " , "225")
var ObtainedMarks=subject1 + subject2 + subject3
var Percentage = (ObtainedMarks/TotalMarks)*100
if (Percentage>=80) {
    Grade = "A-one"
    Remarks = "Superb performance"
}
else if (Percentage>=70) {
    Grade = "A"
    Remarks = "Good performance"
}
 else if (Percentage>=60) {
    Grade = "B"
    Remarks = "Need to improve"
}
else {
    Grade = "Fail"
    Remarks = "You are Failed!"
}
document.writeln("<h2>Marks Sheet</h2><br><br>")
document.writeln("Total Marks : " +TotalMarks+"<br>")
document.writeln("Obtained Marks : " +ObtainedMarks+"<br>") 
document.writeln("Percentage : " +Percentage+"<br>")
document.writeln("Your grade : " +Grade+"<br>")
document.writeln("Remarks : " +Remarks+"<br>")
// Q7
var secret=4
var game= +prompt("Guess the Secret Number : ")
if (game==secret) {
    alert("Bingo! Correct Answer")
}
else if(game+1==secret) {
    alert("Close enough to the correct answer!")
}
// Q9
var number = +prompt("Enter a number: ")
if (number%2==0) {
    
    alert("The Number is Even")
}
else{
    alert("The Number is Odd")
}
// Q10
var temp = +prompt("Enter the temperature:");

if (temp > 40) {
    alert("It is too hot outside.");
} else if (temp > 30) {
     alert("The Weather today is Normal.");
} else if (temp > 20) {
     alert("Today’s Weather is cool.");
} else if (temp > 10) {
     alert("OMG! Today’s weather is so Cool.");
} else {
     alert ("It's very cold outside.");
}
// Q11
let firstNumber = +prompt("Enter first number:");
let secondNumber = +prompt("Enter second number:");
let operator = prompt("Enter operation (+, -, *, /, %):")
if (operator === "+") {
     alert(+firstNumber + +secondNumber);
} 
else if (operator === "-") {
      alert(+firstNumber+ - +secondNumber);
} 
else if (operator === "*") {
      alert(+firstNumber * +secondNumber);
} 
else if (operator === "/") {
    if (secondNumber !== 0) {
          alert(+firstNumber / +secondNumber);
    } else {
        ("Error! Cannot divide by zero.");
    }
} 
else if (operator === "%") {
      alert(+firstNumber % +secondNumber);
} 
else {
      alert ("Invalid operator!");
}
// CHAPTER11
// Q1
document.writeln("CHAPTER 11 <br><br>")
var a = 5;value
var b = 6;

if (a !== b) {
document.writeln("They are not equal <br><br>");
}              
//  Q2
var e = 5;
var f = 8;
if (e >= f) {
 alert ("The  of e is not greater than  the value of f ");
} 
 // Q3
 var num = 8;
if (num !== 5) {
  num = 5;
} 
// Q5
var home = prompt("Enter Your Name" )
if (home!==Sara) {
    document.writeln("No Match")
}
CHAPTER12
document.writeln("<h2>CHAPTER 12 </h2><br>")
// Q1
var num1 = prompt("Enter  first number " ,"15");
var num2 = prompt("Enter  second number " ,"9");
if (num1 <= num2) {
  document.write("num1 is greater than or equal to num2");
} else {
  document.write("num1 is less than num2");
}
// Q2
var subject1 = +prompt("Enter marks of subject1 ", "63")
var subject2 = +prompt("Enter marks of subject2 ", "60")
var subject3 = +prompt("Enter marks of subject3 " , "70")
var TotalMarks = +prompt("Enter Total Marks " , "225")
var ObtainedMarks=subject1 + subject2 + subject3
var Percentage = (ObtainedMarks/TotalMarks)*100
if (Percentage>=80) {
    Grade = "A-one"
    Remarks = "Superb performance"
}
else if (Percentage>=70) {
    Grade = "A"
    Remarks = "Good performance"
}
 else if (Percentage>=60) {
    Grade = "B"
    Remarks = "Need to improve"
}
else {
    Grade = "Fail"
    Remarks = "You are Failed!"
}
document.writeln("<h2>Marks Sheet</h2>")
document.writeln("Total Marks : " +TotalMarks+"<br>")
document.writeln("Obtained Marks : " +ObtainedMarks+"<br>") 
document.writeln("Percentage : " +Percentage+"<br>")
document.writeln("Your grade : " +Grade+"<br>")
document.writeln("Remarks : " +Remarks+"<br>")
// Q3
var b = 20
if (b === 10) {
alert("b is 10");
}
else{
   alert("The correct value of b is "+b) 
}
// Q4
var city = prompt("Enter a city:");

if (city === "Karachi") {
  alert("You entered Karachi.");
} else if (city === "Lahore") {
  alert("You entered Lahore.");
} else {
  alert("You entered a different city.");
}
//CHAPTER 13
document.writeln("<h2>CHAPTER 13 </h2>")
// Q1
var a = 3
var b = 3
var c = 7
var d = 7
if (a === b && c === d){
    document.writeln("Correct <br>")
}
// Q2
var a = 3
var b = 3
var c = 7
var d = 7
if (a === b || c !== d){
    document.writeln("Bingo <br>")
}
// Q3
var s = "Hamza"
var t = "Arsalan"
var age = 40

if ((s === "Hamza" || t === "Arsalan") && age < 60) {
    document.writeln("You are Selected")
}
// Q5
var firstName = Muntaha;
var lastName = Sohail;
var userFirstName = prompt("Enter your first name:");
var userLastName = prompt("Enter your last name:");
if (userFirstName === firstName && userLastName === lastName) {
    alert("Welcome! Your names match.");
}
// CHAPTER 14
document.writeln("<h2>CHAPTER 14 </h2>")
// Q1
var password = prompt("Enter your password:");
if (password !== "") { 
    if (password.length <= 5) { 
        alert("Password must be greater than 5");
    } else { 
        alert("OK");
    }
}
// Q2
var a = 14;     
var c = "Max"; 
if (a === 14) {      
    if (c === "Max") {  
        alert("OK");  
    }
}
// Q3
var a = 14;     
var c = "Max"; 
if (a === 14 && c==="Max"){  
        alert("OK");  
}
// Q4

var num1 = 30;
var num2 = 30;
if (num1 === num2) {           
    if (num1 <= num2) {        
        alert("Both conditions are true!"); 
    }

// CHAPTER14
document.writeln("CHAPTER 14 <br><br>")}
// Q1
var students = []
// Q3
var fruits = ["Apple", "Banana", "Mango", "Orange"];
// Q4
var figures = [20, 30, 40, 50, 60];
// Q5
var boolean = [true, false, true, false];
// Q6 
let mixed = ["Haris", 25, true, "AbdulHadi", false];
// Q7
let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
document.write("<h3>Available Education Qualifications in Pakistan:</h3>");
for (let i = 0; i < qualifications.length; i++) {
    document.write((i + 1) + ") " + qualifications[i] + "<br>");
}
// Q8
var students = ["Rooma","Saba","Umama"]
var scores = [350, 250, 400]
var Totalmarks = 500
for (var i = 0; i<students.length; i++){
    var Percentage = (scores[i]/Totalmarks)*100
    document.write("Score of " +students[i]+ " is "+scores[i]+ ".Percentage : "+Percentage+" %<br>"
    )
}
// Q9a
var colors = ["Red ", " Green ", " Blue ", " Yellow"];
document.write("<h4>Initial Colors Array:</h4>");
document.write(colors+ "<br><br>");
// Q9a
var newColorStart = prompt("Which color do you want to add to the beginning of the array?" ,"Burlywood");
colors.unshift(newColorStart)
document.write("<h4>Updated Colors Array (after adding colors to the  beginning):</h4>");
document.write(colors+ "<br><br>");
// Q9b
var colorAtEnd = prompt("Which color do you want to add to the end?" , "Pink");
colors.push(colorAtEnd);
document.write("<h4>Updated Colors Array (after adding colors to the end):</h4>");
document.write(colors+ "<br><br>");
// Q9c
colors.unshift("Burgundy", "Voilet")
document.write("<h4>Updated Colors Array (after adding two colors to the beginning):</h4>");
document.write(colors+ "<br><br>")
// Q9d
colors.shift();
document.write("<h4>Updated Colors Array (after removing color from the beginning):</h4>");
document.write(colors+ "<br><br>")
// CHAPTER15
document.writeln("<h2>CHAPTER 15(Array I)</h2>")
// Q1
var arr = [];
// Q2
var d = ["toys"];
// Q3
var alphabet = ["h", "i", "j", "k"];
document.writeln(alphabet[2]+"<br>"); 
// Q4
var alphabet = ["h","i","j","k","l","m","n","o"];
document.writeln("Total length of array is: " + alphabet.length+"<br>");
// Q5
var colors = ["Red"]; 
colors[1] = "Blue"; 
document.writeln(  colors[1]+"<br><br>");
// CHAPTER16
document.writeln("<h2>CHAPTER 16(Array II)</h2>")
// Q1
var fruits = ["Apple"];  
fruits.push("Mango");     
document.writeln( fruits+'<br>');
// Q2
var Alphabet = ["h", "i", "j", "k"];
Alphabet.pop();  
document.writeln( Alphabet+"<br>");
// Q3
var Alphabet = ["h", "i", "j", "k"];
Alphabet.push(5); 
document.writeln( Alphabet+"<br><br>");
document.writeln("<h2>CHAPTER 16(Array III)</h2>")
// Q1
var sizes = ["S", "M", "XL", "XXL", "XXXL"];
sizes.shift();
document.writeln(sizes+"<br>")
// Q2
var sizes = ["S", "M", "XL", "XXL", "XXXL"];
sizes.unshift(1, 2, 3);
document.writeln(sizes+"<br>")
// Q3
var arr = ["lunch"];
arr.unshift("brunch");
alert(arr[0]);
// Q4
var sizes = ["S", "M", "XL", "XXL", "XXXL"];
sizes.splice(2, 0, "L");
document.writeln(sizes+"<br>")
// Q5
var sizes = ["S", "M", "XL", "XXL", "XXXL"];
var newSizes = sizes.slice(0, 3);
document.writeln(sizes+"<br>")
// Q6
var pets = ["dog", "cat", "ox", "duck", "frog"];
pets.splice(1, 3, "ostrich", "parrot");
document.writeln(pets+"<br>")
// Q7
var pets = ["dog", "cat", "ox", "duck", "frog"];
pets.splice(1, 2);
document.writeln(pets+"<br>")
// Q8
var pets = ["dog", "cat", "ox", "duck", "frog", "flea"];
var newPets = pets.slice(3, 5);
document.writeln(newPets+"<br><br>")
// CHAPTER17 - 21 
document.writeln("<h2>CHAPTER (17 -21)</h2>")
// Q1
var arr = [[]];
// Q2
var arr = [[0,1,2,3]
           [1,0,1,3]
           [2,1,0,1]
        ];
// Q3
 var numbers = [1,2,3,4,5,6,7,8,9,10];
for (let i = 0; i < numbers.length; i++) {
    document.writeln(numbers[i]+ "<br>");
}
// Q4
var number = +(prompt("Enter table number:" ,"8"));
var length = +(prompt("Enter table length:", "12"));
for (let i = 1; i <= length; i++) {
    document.writeln(number + " x " + i + " = " + (number * i)+"<br>");
}
// Q5
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (let i = 0; i < fruits.length; i++) {
    document.writeln(fruits[i]+"<br>");
}
// Q6
document.write("<h3>Counting:</h3>");
for (let i = 1; i <= 15; i++) {
    document.write(i + ", ");
}
//  Reverse Counting
document.write("<h3>Reverse Counting:</h3>");
for (let i = 10; i >= 1; i--) {
    document.write(i + ", ");
}
//  Even
document.write("<h3>Even:</h3>");
for (let i = 0; i <= 20; i += 2) {
    document.write(i + ", ");
}

// d. Odd
document.write("<h3>Odd:</h3>");
for (let i = 1; i < 20; i += 2) {
    document.write(i + ", ");
}

//  Series (k)
document.write("<h3>Series:</h3>");
for (let i = 2; i <= 20; i += 2) {
    document.write(i + "k, <br><br> ");
}
// Q7
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var item = prompt("Enter the item you want to search:");
var bakery = item.toLowerCase();
var found = A.some(function(food) {
    return food.toLowerCase() === bakery;
});
if (found) {
    alert("Yes, the item is found in the list.");
} else {
    alert("No, the item is not found in the list.");
}
// Q8
var A = [24, 53, 78, 91, 12];
var largest = A[3];
for (var i = 1; i < A.length; i++) {
    if (A[i] > largest) {
        largest = A[i];
    }
}
document.writeln("The largest number is: " + largest+"<br>");
//Q9
var A = [24, 53, 78, 91, 12];
var smallest = A[0]; 
for (var i = 1; i < A.length; i++) {
    if (A[i] < smallest) {
        smallest = A[i];
    }
}
document.writeln("The smallest number is: " + smallest+ "<br>"); 
// Q10
for (var i = 1; i <= 100; i++) {
    if (i % 5 === 0) {
        document.writeln(+i);
    }
}

