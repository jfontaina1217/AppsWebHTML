let num1 = prompt("Introduce un numero ")
let num2 = prompt("Introduce otro numero ")
let operador = prompt("Introduzca un operador (+, -, * o /) ")

if (operador == "+") {
    alert(Number(num1) + Number(num2))
} else if (operador == "-") {
    alert(num1 - num2)
} else if (operador == "*") {
    alert(num1 * num2)
} else if (operador == "/" && num2 == 0) {
    alert("No es pot dividir entre zero")
} else if (operador == "/") {
    alert(num1 / num2)
} else {
    alert("Operació no valida")
}