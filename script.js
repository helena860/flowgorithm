let alturaMetros = Number(prompt("Escreva sua altura em metros"));



if(isNaN(alturaMetros)) {
    alert("Não é um número")
} else {

    if(alturaMetros >= 1.40) {
        alert("Você pode entrar no brinquedo");

    } else {
        alert("Você não pode entrar no brinquedo");
    }
}