var n1 = ''
var n2 = ''
var operador = ''
var resultado = ''

var visor = document.getElementsByClassName('resultado')[0]

// Gpt fez
function atualizar() {
    if (resultado !== '') {
        visor.innerText = `${resultado} = ${n1}${operador}${n2}`
    } else if (n1 !== '' && operador !== '' && n2 !== '') {
        visor.innerText = n1 + operador + n2
    } else if (n1 !== '' && operador !== '' && n2 === '') {
        if (operador === '+' || operador === '-' || operador === '÷' ){ // da uma revisada aqui meu parceiro...
            visor.innerText = operador + n1
        } else {
             visor.innerText = n1 + operador
        }
    } else if (n1 !== '' && operador === '' && n2 === '') {
        visor.innerText = n1
    } else { // fala meu garoto, esse BO ta com BO. da um olhada pra mim mais tarde
        visor.innerText = '...Vix... tem algum BO'
        visor.style.color = 'red'
        visor.style.fontSize = '1.5rem'
    }
}

function numb(valor) {
    if (operador == '') {
        n1 += valor.dataset.numb
        visor.style.color = ''
        visor.style.fontSize = ''
        atualizar()
    } else {
        n2 += valor.dataset.numb
        atualizar()
    }
}

function ope(elemento) {
    if (resultado != ''){
        n1 = resultado
        resultado = ''
        operador = elemento.dataset.ope
        n2 = ''
    } else {
        operador = elemento.dataset.ope
    }
    atualizar()
}

function caucular(){
    if (resultado != ''){
        n1 = resultado
        resultado = ''
        operador = ''
        n2 = ''
    } else if (n1 == '') { 
        visor.innerText = '...Sem número num tem como, né filho '
        visor.style.color = 'red'
        visor.style.fontSize = '1rem'
    } else if (operador == '') {
        visor.innerText = 'Sem operador aritmético'
        visor.style.color = 'red'
        visor.style.fontSize = '1rem'
    } else {
        adicao()
        subtracao()
        multiplicacao()
        divisao()
    }
    atualizar()
}

function adicao() {
    if (operador == '+') {
        resultado = Number(n1) + Number(n2)
        atualizar()
    }
}

function subtracao() {
    if (operador == '-') {
        resultado = Number(n1) - Number(n2)
        atualizar()
    }
}

function multiplicacao() {
    if (operador == 'x') {
        resultado = Number(n1) * Number(n2)
        atualizar()
    }
}

function divisao() {
    if (operador == '÷') {
        resultado = Number(n1) / Number(n2)
        atualizar()
    }
}

function limpar() {
    n1 = ''
    n2 = ''
    operador = ''
    resultado = ''
    atualizar()
}