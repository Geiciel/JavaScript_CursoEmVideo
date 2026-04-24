var n1 = 5
var n2 = 10

// operadores de aritmética
var adicao = n1 + n2 // soma
var subtracao = n2 - n1 // subtração
var multiplicacao = n1 * n2 // multiplicação
var divisao = n2 / n1 // divisão reais
var resto = n2 % n1 // resto da divisão
var exponenciacao = n1 ** 2 // exponenciação (ex: n1 elevado a 2)


function veri() {
    var input = Number(document.getElementById('idnume').value)
    if (input == 1) {
    alert(`O resutado da adição é ${adicao}`)
    }
    if (input == 2) {
    alert(`O resultado da subtração é ${subtracao}`)
    }
    if (input == 3) {
    alert(`O resultado da multiplicação é ${multiplicacao}`)
    }
    if (input == 4) {
    alert(`O resultado da divisão é ${divisao}`)
    }
    if (input == 5) {
    alert(`O resultado do resto da divisão é ${resto}`)
    }
    if (input == 6) {
    alert(`O resultado da exponenciação é ${exponenciacao}`)
    }
    if (input != 1 && input != 2 && input != 3 && input != 4 && input != 5 && input != 6) {
    alert('Operação não encontrada. Tente novamente.')
    }
}

// operadores de comparação

var igual = n1 == n2 // igualdade
var diferente = n1 != n2 // diferença
var maior = n1 > n2 // maior que
var menor = n1 < n2 // menor que
var maiorOuIgual = n1 >= n2 // maior ou igual
var menorOuIgual = n1 <= n2 // menor ou igual

// operadores lógicos
var e = (n1 == 5 && n2 == 10) // operador lógico E (os dois devem ser verdadeiros)
var ou = (n1 == 5 || n2 == 20) // operador lógico (apenas um deve ser verdadeiro)
var nao = !(n1 == 5) // operador lógico NÃO (qualquer coisa diferente de 5 é verdadeiro)

//function veri2() {
//    var input2 = Number(document.getElementById('idnume2').value)
//    if (input2 == 1) {
//        alert(`O resultado do operador lógico E é ${e}`)
//    }
//    if (input2 == 2) {
//        alert(`O resultado do operador lógico OU é ${ou}`)
//    }
//    if (input2 == 3) {
//        alert(`O resultado do operador lógico NÃO é ${nao}`)
//    }
//   if (input2 != 1 && input2 != 2 && input2 != 3) {
//        alert('Operação não encontrada. Tente novamente.')
//    }
//}

// operador ternário

var n3 = 5
var n4 = 50

n3 / n4 == 1 ? 'Verdadeiro' : 'Falso' // se n3 dividido por n4 é igual a 1, retorna 'Verdadeiro', caso contrário, retorna 'Falso'
n3 / n4 == 0 ? 'Verdadeiro' : 'Falso'