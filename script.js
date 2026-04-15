let numero = Number(prompt("Digite um numero inteiro"));

if (isNaN(numero)) {
alert("não é um número")

} else {
    if (numero %2 == 0) {
        alert("Esse número é par")
        //if.coloquei uma condição
    } else {
        alert("Esse número é ímpar")
    }
}