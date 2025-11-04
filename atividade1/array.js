"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readlinesync = require("readline-sync");
var numeros = new Array(2, 5, 1, 3, 4, 5, 9, 7, 8, 10, 6);
var nescolhido = readlinesync.questionInt("\nDigite o numero que voce deseja encontrar: ");
var posicao = numeros.indexOf(nescolhido);
if (posicao !== -1) {
    console.log("O numero ".concat(nescolhido, " esta localizado na posicao: ").concat(posicao));
}
else {
    console.log("\nO numero ".concat(nescolhido, " nao foi encontrado!"));
}
