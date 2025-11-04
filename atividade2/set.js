"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readlineSync = require("readline-sync");
var numeros = new Set([2, 5, 1, 3, 4, 9, 7, 8, 10, 6]);
var nescolhido = readlineSync.questionInt("\nDigite o número que você deseja encontrar: ");
if (numeros.has(nescolhido)) {
    console.log("\nO n\u00FAmero ".concat(nescolhido, " foi encontrado!"));
}
else {
    console.log("\nO n\u00FAmero ".concat(nescolhido, " n\u00E3o foi encontrado!"));
}
