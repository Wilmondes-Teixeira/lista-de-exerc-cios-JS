// Exercicio 2 - Estrutura de repetição

// Percorrer uma lista de nomes, contendo os nomes:
// Eduardo, Maria, Fernando, Joao e Francisco
// Numero da execução, começando em 1
// Nome que está sendo executado
// Separadores

// Execução: 1
// Nome: Eduardo

var nomes = ['Eduardo', 'Maria', 'Fernando', 'Joao', 'Francisco'];

for (let i = 0; i < nomes.length; i++) {
    console.log("Execução: " + (i + 1));
    console.log('Nome: ' + nomes[i]);
    console.log('----------------------');
}
