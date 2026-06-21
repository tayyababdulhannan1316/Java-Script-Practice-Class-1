// document.getElementById("heading3").innerText = "Java Script"
// document.getElementById("heading3").innerHTML = "<span style= 'color:red'>Java Script</span>"
// document.getElementById("heading3").innerText = "<span style= 'color:red'>Java Script</span>"
// document.getElementById("heading3").innerHTML = 'Javascript'
// document.getElementById("heading3").style.color = 'blue'
document.getElementById("heading2").innerText = "Heading2 updated"
document.getElementById("btn1").onclick = function (){
    const date = new Date()
    document.getElementById("heading3").innerHTML = 'Javascript'
    document.getElementById("heading3").innerHTML = date
    alert (date)
    console.log(date)

}
document.getElementById("btn-on").onclick = function () {
    document.getElementById("bulb").src = "/images/pic_bulbon.gif"
    document.body.style.backgroundColor = "black"
    
}
document.getElementById("btn-off").onclick = function () {
    document.getElementById("bulb").src = "/images/pic_bulboff.gif"
    document.body.style.backgroundColor = "gray"
    
}