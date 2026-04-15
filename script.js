let compraPreco = Number(prompt("Escreva o valor da compra"));
let compraDesconto = compraPreco - (compraPreco * 0.02);
let compraCashback = compraPreco * 0.02

if(isNaN(compraPreco)) {
    alert("Não é um número")
} else {

    if(compraPreco >= 150) {
        alert(`você ganhou um desconto de 2% o preço na sua compra é de R$${compraDesconto}`);

    } else {
        alert(`Você ganhou um cashback de R$${compraCashback}`);
    }
}