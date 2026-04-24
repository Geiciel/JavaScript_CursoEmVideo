let primeiroValor = ''
let operador = ''
let segundoValor = ''
let resposta = ''
let resp = document.getElementsByClassName('result')[0];

resp.style.color = '#fff'

function atualizarVisor() {
   if (operador === '*'){
    resp.innerText = primeiroValor + 'x' + segundoValor
   } else if (operador === '/'){
    resp.innerText = primeiroValor + '÷' + segundoValor
   } else {
    resp.innerText = primeiroValor + operador + segundoValor
   }
}

function num(elemento){
    if (operador === '') {
        primeiroValor += Number(elemento.dataset.num)
        resp.innerText = primeiroValor
    } else {
        segundoValor += Number(elemento.dataset.num)
        resp.innerText = segundoValor
    }
    atualizarVisor();
}

function oper(operar) {
    operador = operar.dataset.oper
    if (primeiroValor === '') return
    operador = operar.dataset.oper
}

function resultado() {
    let n1 = Number(primeiroValor)
    let n2 = Number(segundoValor)
    if (operador === '+'){
        resposta = n1 + n2
    } else if (operador === '-') {
        resposta = n1 - n2
    } else if (operador === '*') {
        resposta = n1 * n2
    } else if (operador === '/') {
        resposta = n2 !== 0 ? n1 / n2 : 'Erro: divisão por zero'
    } else {
        resposta = 'Erro: operador inválido'
    }

    if (operador === '*'){
    resp.innerText = `${resposta} =${primeiroValor}x${segundoValor}`
   } else if (operador === '/'){
    resp.innerText = `${resposta} =${primeiroValor}÷${segundoValor}`
   } else {
    resp.innerText = `${resposta} =${primeiroValor}${operador}${segundoValor}`
   }
}

function limpar(){
    location.reload()
}