let valores = []
let quantidadeValores = ''
let somaValores = ''
let saida = document.querySelector('select#result')
let div = document.querySelector('div#div_saida')

let lis = 0
let num = 0

function nada(){
    alert('[ERRO] Por favor coloque um valor solicitado')
}

function lista(nu, li){
    if (li.indexOf(nu) != -1){
        return true
    } else {
        if (nu !== 0){
            lis = 1
        }
        return false
    }
}

function numero(n){
    if (n >= 1 && n <= 100){
        return true
    } else {
        if (n == 0){
            nada()
        } else {
            num = 1
        }
        return false
    }
}

function adicionar(){
    let entrada = Number(document.querySelector('input#numb').value)
    if (!lista(entrada, valores) && numero(entrada)) {
        valores.push(entrada)
        let resposta = document.createElement('option')
        resposta.text = `O valor ${entrada} foi adicionado`
        saida.appendChild(resposta)
        document.querySelector('input#numb').value = ''
        valores.sort()
        div.innerHTML = ''
    } else {
        if (num == 1){
            alert('[ERRO] Número acima do solicitado')
            document.querySelector('input#numb').value = ''
        } else if (lis == 1){
            alert('[ERRO] Esse valor ja foi adicionado')
            document.querySelector('input#numb').value = ''
        }
    }
}

function finalizar() {
    if (valores == 0){
        alert('[ERRO] Adicione valores acima')
    } else {
    quantidadeValores = valores.length
    let maior = valores[0]
    let menor = valores[0]
    let soma = 0
    let media = 0
    for (let posicao in valores){
        soma += valores[posicao]
        if (valores[posicao] > maior)
            maior = valores[posicao]
        if (valores[posicao] < menor)
            menor = valores[posicao]
    }
    media = soma / quantidadeValores

    div.innerHTML = `<p>Foi adicionado ${quantidadeValores} números</p>`
    div.innerHTML += `<p>O maior valor informado foi ${maior}</p>`
    div.innerHTML += `<p>O menor valor informado foi ${menor}</p>`
    div.innerHTML += `<p>Somando todos os valores, temos ${soma}</p>`
    div.innerHTML += `<p>A média dos valores digitados é ${media}</p>`
    }
}

/* Tentando sozinho 
    function adicionar() {
        let entrada = Number(document.querySelector('input#numb').value)
        let saida = document.querySelector('select#result')
        let valores = []
        let quantidadeValores = ''
        let somaValores = ''
        if (entrada == ''){
            alert('[ERRO] Coloque um número valido')
        } else if (entrada > 100) {
            alert('[ERRO] O valor é maior que o requisitado')
        } else {
            let verificar = valores.indexOf(entrada)
            if (valores.indexOf(Number()) == -1) {
                valores.push(entrada)
                valores.sort()
                document.querySelector('input#numb').value = ''
                let resposta = document.createElement('option')
                resposta.text = `O valor ${valores} foi adicionado`
                saida.appendChild(resposta)
            } else {
                alert('[ERRO] Esse valor ja foi adicionado')
            }
        }
    }

*/