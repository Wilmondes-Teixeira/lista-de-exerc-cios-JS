// Exercicio 1 - Decisão
// Dado que tenho o valor de uma compra, o metodo de pagamento e o frete a ser pago.
// Faça uma estrutura onde:

// Se o valor da compra for maior que 200 e o metodo de pagamento for dinheiro, o frete seja gratis
// Se o valor da compra for maior que 200 e o metodo de pagamento for cartão, o frete seja de 20 reais
// Se o valor da compra for menor ou igual a 200 e o metodo de pagamento for dinheiro, o frete seja de 30 reais
// Se o valor da compra for menor ou igual a 200 e o metodo de pagamento for cartão, o frete seja de 50 reais

// Imprima na tela o valor da compra, metodo de pagamento e o valor do frete.

const prompt = require("prompt-sync")(); // importa o prompt-sync

var valor = parseFloat(prompt("Digite o valor da compra: ")); 
var metodo = prompt("Digite o método de pagamento (dinheiro ou Cartão): "); 
var frete = 0;

if (valor > 200 && metodo == 'dinheiro'){
    console.log("Valor da compra: " + valor, ", pago em: " + metodo, " saiu com frete gratís");
}else if (valor > 200 && metodo == 'Cartão'){
    console.log("Valor da compra: " + valor, ", Pago em: " + metodo, " frete: $20 reais");
}else if (valor <= 200 && metodo == 'dinheiro'){
    console.log("Valor da compra: " + valor, ", Pago em: " + metodo, " frete: $30 reais");
}else if (valor <= 200 && metodo == 'Cartão'){
    console.log("Valor da compra: " + valor, ", Pago em: " + metodo, " frete: $50 reais");
}else{
    console.log('Informações inválidas')
}