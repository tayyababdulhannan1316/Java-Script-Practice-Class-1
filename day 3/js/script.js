//concatenate some string
document.getElementById("Concat_string").onclick = function () {
  let string1 = "Prould to be ";
  let string2 = "A Muslim";
  let banger = "!";
  alert(string1 + string2 + banger);
  let str1 = "Tayyab ";
  let str2 = "Abdul Hannan";
  let str3 = str1 + " " + str2;
  document.getElementById("result").innerHTML = "";
  document.getElementById("result").innerHTML = str3;
};
//Ask from user
document.getElementById("ask_name").onclick = function () {
  let displayMessage = "Good Day";
  let firstName = prompt("Enter Your First Name.");
  let lastname = prompt("Enter Your Last Name.");
  console.log(displayMessage + " " + firstName + " " + lastname);
  let out = displayMessage + " " + firstName + " " + lastname;
  document.getElementById("result").innerHTML = "";
  document.getElementById("result").innerHTML = out;
  console.log(typeof firstName);
};
//comparison operations
document.getElementById("Comp_operator").onclick = function () {
  let value1 = +prompt("enter first value");
  let value2 = +prompt("enter second value");
  console.log("data type and Values in both variables:");
  console.log("Value 1:", value1, "Type:", typeof value1);
  console.log("Value 2:", value2, "Type:", typeof value2);

  if (value1 > value2) {
    alert("Value 1 is greater than Value 2.");
  }
  if (value1 < value2) {
    alert("Value 1 is less than Value 2.");
  }
  if (value1 == value2) {
    alert("Value 1 is equal to Value 2.");
  }
  console.log("1. Equal to (==):", value1 == value2);
  console.log("2. Not equal to (!=):", value1 != value2);
  console.log("3. Strict equal to (===):", value1 === value2);
  console.log("4. Strict not equal to (!==):", value1 !== value2);
  console.log("5. Greater than (>):", value1 > value2);
  console.log("6. Less than (<):", value1 < value2);
  console.log("7. Greater than or equal to (>=):", value1 >= value2);
  console.log("8. Less than or equal to (<=):", value1 <= value2);
  document.getElementById("result").innerHTML = "";
  document.getElementById("result").innerHTML = "you did a good job";
};
//IfeElse if
document.getElementById("if_elseIf").onclick = function () {
  document.getElementById("result").innerHTML = "";
  let marks = +prompt("enter Marks of Student");
  if (marks >= 90) {
    alert("You Got A+");
    document.getElementById("result").innerHTML = "You got A+";
  } else if (marks >= 80) {
    alert("You Got A");
    document.getElementById("result").innerHTML = "You Got A";
  } else if (marks >= 70) {
    alert("You Got B");
    document.getElementById("result").innerHTML = "You Got B";
  } else if (marks >= 60) {
    alert("You Got C");
    document.getElementById("result").innerHTML = "You Got C";
  } else if (marks >= 50) {
    alert("You Got D");
    document.getElementById("result").innerHTML = "You Got D";
  } else {
    alert(" Your Are fail");
    document.getElementById("result").innerHTML = "You Are fail";
  }
};
//Testing set of Conditions
document.getElementById("conditionSets").onclick = function () {
  let age = +prompt("Your age?");
   if(age<18){
    console.log("You are a baby :>> ");
  } else {
  let weight = +prompt("Your Weight?");
  if (age >= 18 && weight <= 70) {
    console.log("You're a smart man.");
  } else if (age >= 18 && weight > 70) {
    console.log("You're a fat guy.");
  } else {
    console.log("Please enter a valid input");
  }
}};
//Nested If
document.getElementById("Nested_if").onclick = function () {
  let age = +prompt("your age?");
  if (age >= 18) {
    let weight = +prompt("Your Weight?");
    // weight = Number(weight)
    if (weight <= 70) {
      console.log("You're a smart man.");
    } else {
      console.log("You're a fat guy.");
    }
  } else {
    console.log("You're a baby");
  }
};
//Login
document.getElementById("login").onclick = function () {
  let username = prompt("Enter Your username");
  if (username == "") {
    alert("Please enter your Username");
    return;
  }
  let password = prompt("Enter Password");
  if (password == "") {
    alert("Please Enter your Password");
    return;
  }
  if (username === "tayyab" && password === "123456") {
    alert("logged In");
  } else {
    alert("incorrect username or password");
  }
};
//Check Condition
document.getElementById("check").onclick = function(){
let value1 = Number(prompt("Enter first digit:"));
let value2 = Number(prompt("Enter second digit:"));

if (value1 >= 0 && value1 <= 9 && value2 >= 0 && value2 <= 9) {
    alert("Both are valid digits");
} else {
    alert("Please enter digits only (0-9)");
}
}

// Clear data
document.getElementById("clear_result").onclick = function () {
  document.getElementById("result").innerHTML = "";
};
document.getElementById("clear_statement").onclick = function () {
  document.getElementById("statement").innerHTML = "";
};

// //practice JS
// let str="tayyab abdu hannan"
// console.log("thanks, " + str + "!")
// let str1="tayyab"
// let str2="Abdul"
// let str3="hannan"
// let str4=str1+str2+str3
// console.log(str4)
// console.log('data type of str4,', typeof(str4))
// let str5=prompt("enter a number")
// console.log(str5, typeof(str5))
// let str5=+prompt("enter a number")
// console.log(str5, typeof(str5))
// let str5=prompt("enter a number")
// str5=str5+1
// console.log(str5, typeof(str5))
// str5=Number(str5)
// str5=str5+1
// console.log(str5, typeof(str5))
// let str=Number(prompt("enter a number"))
// console.log(str, typeof(str))
// if(str==0){
//     alert("your number is equal to 0")
// }
// if(str==='0'){

//     alert("your number is equal to 0 but different data type")
// }
// Declare variables for demonstration
// let a = 10;
// let b = 20;
// let c = '10';

// // 1. Equal to (==)
// console.log("a == c:", a == c); // true (type coercion)

// // 2. Not equal to (!=)
// console.log("a != b:", a != b); // true

// // 3. Strict equal to (===)
// console.log("a === c:", a === c); // false (no type coercion)

// // 4. Strict not equal to (!==)
// console.log("a !== c:", a !== c); // true

// // 5. Greater than (>)
// console.log("b > a:", b > a); // true

// // 6. Less than (<)
// console.log("a < b:", a < b); // true

// // 7. Greater than or equal to (>=)
// console.log("a >= c:", a >= c); // true (type coercion applied)

// // 8. Less than or equal to (<=)
// console.log("b <= a:", b <= a); // false

// // Extra: Comparison with non-numeric types
// let str1 = "apple";
// let str2 = "banana";

// console.log("str1 < str2:", str1 < str2); // true (lexicographical order)
// console.log("str1 > str2:", str1 > str2); // false
// Predefined values

// let value1 = 15;
// let value2 = 10;

// console.log("Predefined Values:");
// console.log("Value 1:", value1, "Type:", typeof value1);
// console.log("Value 2:", value2, "Type:", typeof value2);

// // Simple if statements for comparison
// if (value1 > value2) {
//     console.log("Value 1 is greater than Value 2.");
// }
// if (value1 < value2) {
//     console.log("Value 1 is less than Value 2.");
// }
// if (value1 == value2) {
//     console.log("Value 1 is equal to Value 2.");
// }

// // Comparison operators
// console.log("1. Equal to (==):", value1 == value2);
// console.log("2. Not equal to (!=):", value1 != value2);
// console.log("3. Strict equal to (===):", value1 === value2);
// console.log("4. Strict not equal to (!==):", value1 !== value2);
// console.log("5. Greater than (>):", value1 > value2);
// console.log("6. Less than (<):", value1 < value2);
// console.log("7. Greater than or equal to (>=):", value1 >= value2);
// console.log("8. Less than or equal to (<=):", value1 <= value2);
