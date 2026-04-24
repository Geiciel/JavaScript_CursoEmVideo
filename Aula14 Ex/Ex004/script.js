function caulcular() {
    let num = document.querySelector('input#num')
    let tab = document.querySelector('select#seltab')

    if (num.value.length == 0){
        alert('Virei adivinha agora? Pra saber qual o número que tu ta pensando')
    } else {
        let n = Number(num.value)
        let c = 1
        tab.innerHTML = ''
        while(c <=10){
            let item = document.createElement('option')
            item.text = `${n} x ${c} = ${n*c}`
            tab.appendChild(item)
            tab.value = `tab${c}`
            c++
        }
    }
}