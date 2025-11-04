import readlinesync = require("readline-sync");

const numeros: Array<number> = new Array<number>(2,5,1,3,4,5,9,7,8,10,6);
const nescolhido: number = readlinesync.questionInt("\nDigite o numero que voce deseja encontrar: ")

const posicao: number = numeros.indexOf(nescolhido);


if (posicao !== -1) {
    console.log(`O numero ${nescolhido} esta localizado na posicao: ${posicao}`);
} else {
    console.log(`\nO numero ${nescolhido} nao foi encontrado!`);
}