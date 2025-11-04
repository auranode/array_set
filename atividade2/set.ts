import * as readlineSync from 'readline-sync';

const numeros: Set<number> = new Set<number>([2, 5, 1, 3, 4, 9, 7, 8, 10, 6]);

const nescolhido: number = readlineSync.questionInt("\nDigite o número que você deseja encontrar: ");

if (numeros.has(nescolhido)) {
  console.log(`\nO número ${nescolhido} foi encontrado!`);
} else {
  console.log(`\nO número ${nescolhido} não foi encontrado!`);
}