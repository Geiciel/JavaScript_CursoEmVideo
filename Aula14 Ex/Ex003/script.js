function calcular() {
    var i = Number(document.querySelector('input#inicio').value)
    var f = Number(document.querySelector('input#fim').value)
    var p = Number(document.querySelector('input#passo').value)

    var rt = document.querySelector('div.restext')
    var re = document.querySelector('div.resulte')
    
    if (i === ''){
        alert('[ERRO] Defina um de valor no inicio')
    } else if (f === '') {
        alert('[ERRO] Determine até onde quer ir')
    } else if (p === '') {
        alert('[ERRO] Determine enqunto entonto que pular')
    } else if (p === 0) {
        alert('[ERRO] Não tem como pular de 0 em 0 tua anta. Vou colocar 1')
        p = 1
        rt.innerHTML = 'Calculando...'
        for (let c = i;c <= f;c += p){
            re.innerHTML += `${c} `
        }
    } else {
        if(i < f) {
            execultaMenor()
        } else {
            execultaMaior()
        } 
    }
    
    function execultaMaior(){
        rt.innerHTML = 'Calculando...'
        for (let c = i;c <= f;c += p){
            re.innerHTML += `${c} \u{1f449}`
        }
        re.innerHTML += `\u{1f3c1}`
    }

    function execultaMenor(){
        rt.innerHTML = 'Calculando...'
        for (let c = i;c >= f;c -= p){
            re.innerHTML += `${c} \u{1f449}`
        }
        re.innerHTML += `\u{1f3c1}`
    }
}