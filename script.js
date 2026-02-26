var age = +prompt("Enter your age:")
if (age > 0 && age <= 18) {
    alert("You are too young.You must study")

} else if (age > 18 && age <= 50) {
    alert("You must work")

} else if (age > 50 && age <= 59) {
    alert("You are gonna be retired")

} else if (age > 59 && age <= 100) {
    alert("You are retired")

} else {
    alert("Error")
}

var time = +prompt("Enter your time:")
if (time >= 0 && time <= 6) {
    alert(time + " am night")

} else if (time >= 7 && time <= 10) {
    alert(time + " am morning")

} else if (time >= 11 && time <= 17) {
    var daytime = time - 12
    alert(daytime + " pm afternoon")

} else if (time >= 18 && time <= 23) {
    var eveningtime = time - 12
    alert(eveningtime + " pm evening")
} else {
    alert("Something get wrong.Try to type time from 0 to 23.")
}

var a = +prompt("Enter first number:")
var b = +prompt("Enter second number:")
var c = +prompt("Enter third number:")
if ((a > b && a < c) || (a < b && a > c)) {
    alert("Avarage number is: " + a)

} else if ((b > a && b < c) || (b < a && b > c)) {
    alert("Avarage number is: " + b)

} else if ((c > a && c < b) || (c < a && c > b)) {
    alert("Avarage number is: " + c)

} else {
    alert("Among numbers exists same numbers or were nit typed numbers")
}