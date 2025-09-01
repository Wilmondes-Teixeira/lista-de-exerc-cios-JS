// Exercicio 3 - Estrutura de repetição e decisão

// Percorrer uma lista de cidades, contendo as cidades:
// Florianópolis, São Paulo, Recife, Salvador, Rio de Janeiro, Porto Alegre, Teresina
// Quando encontrar a cidade Salvador, pare a execução, e diga em que posição está

var cidades = ['Florianópolis', 'São Paulo', 'Recife', 'Salvador', 'Rio de Janeiro', 'Porto Alegre', 'Teresina'];

for (let i = 0; i < cidades.length; i++) {
    if (cidades[i] === "Salvador") {
        console.log("Posição: " + (i + 1));
        console.log("Cidade: " + cidades[i]);
    }
}