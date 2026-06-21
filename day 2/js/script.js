// let firstName = "tayyab"
// let lastName = "abdul hann"
// let fullName = firstName + " " + lastName
// alert (firstName)
// alert(lastName)
// alert(fullName)
// alert("Thanku!" + " " + fullName)

// function handleAlert() {}
// const handleAlert = function () {}
const handleAlert = () => {
    alert("we are learning JS")
}
//alert Name
document.getElementById("alert_name").onclick = function () {
    let str1 = "Tayyab Abdul Hannan"
    alert(str1)
    let fullName = "alert('Tayyab Abdul Hannan')";
    document.getElementById("statement").innerHTML = ""
    document.getElementById("statement").innerHTML = fullName;
}
//alert Number
document.getElementById("alert_num").onclick = function () {
    alert(1122);
    let statement = "alert(1122)"
    document.getElementById("statement").innerHTML = ""
    document.getElementById("statement").innerHTML = statement
}
//Variable Names
document.getElementById("Variable_name").onclick = function () {
    let variable_name = "<ul class='text-start'><li>A variable name can't contain any spaces</li><li>A variable name only containe letters, numbers, dollar sign and underscore</li><li>Variable name cannott be a javascript keyword. For Example<code>userAlerts</code> and <code>my Var.</code></li></ul>"
    document.getElementById("result").innerHTML = "";
    document.getElementById("result").innerHTML = variable_name
}
//Camel Case
document.getElementById("camelcase").onclick = function () {
    let Camel_Case = "<h3>Examples</h3><br>user<br>userResponse<br>userResponseTimeAndDate"
    document.getElementById("result").innerHTML = "";
    document.getElementById("result").innerHTML = Camel_Case
}
//Add 2 Numbers
document.getElementById("add").onclick = function () {
    document.getElementById("statement").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    let a = 10
    let b = 20
    let sum = a + b
    document.getElementById("statement").innerHTML = "<br>value of a=>" + a + "<br> value of b=>" + b + "<br>sum=>" + a + "+" + b;
    document.getElementById("result").innerHTML = "<b>" +  sum + "</b>" 
}
//Subtract 2 Numbers
document.getElementById("subtract").onclick = function () {
    document.getElementById("statement").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    let num1 = 15
    let num2 = 12
    let sub = num1 - num2
    document.getElementById("statement").innerHTML = "Let =" + num1 + "<br> Let =" + num2 + "<br>Let =" + num1 + "-" + num2;
    document.getElementById("result").innerHTML = "<b>" +  sub + "</b>" 
}
//Multiply 2 Numbers
document.getElementById("mul").onclick = function () {
    document.getElementById("statement").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    let a = 20
    let b = 10
    let multiply = a*b
    document.getElementById("statement").innerHTML = "value of a=>" + a + "<br> value of b=>" + b + "<br>Multiplication=>" + a + "*" + b;
    document.getElementById("result").innerHTML = "<b>" +  multiply + "</b>" 
}
//Divide 2 Numbers
document.getElementById("div").onclick = function () {
    document.getElementById("statement").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    let a = 20
    let b = 5
    let div = a/b
    document.getElementById("statement").innerHTML = "value of a=>" + a + "<br> value of b=>" + b + "<br>Division=>" + a + "/" + b;
    document.getElementById("result").innerHTML = "<b>" +  div + "</b>" 
}
//Calculate some numbers
document.getElementById("cal").onclick = function () {
    document.getElementById("statement").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    let calculate = parseInt(((7+3**2)*(12-4))/6+5**2-(8/2))
    document.getElementById("statement").innerHTML = "Calculation of an arithmaic expression=>((7+3**2)*(12-4))/6+5**2-(8/2)";
    document.getElementById("result").innerHTML = "<b>" +  calculate + "</b>";
}
// Clear data
document.getElementById("clear_statement").onclick = function () {
    document.getElementById("statement").innerHTML = ""
}
document.getElementById("clear_result").onclick = function () {
    document.getElementById("result").innerHTML = ""
}