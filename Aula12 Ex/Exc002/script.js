function verificar() {
    var data = new Date()
    var ano = data.getFullYear()
    var fano = document.querySelector('input#ano')
    var resultado = document.querySelector('div#result')
    if (fano.value.length == 0 || fano.value > ano){
        alert('[ERRO] Verrifique os dados e tentente novamente')
    } else {
        var mulher = document.querySelector('input#fema')
        var homem = document.querySelector('input#masc')
        var idade = ano - Number(fano.value)
        var genero = ''
        var img = document.createElement('img') // 'createElement()' serve para criar um elemento 
        img.setAttribute('id', 'imgs') // 'setAttribute()' serve para colocar um atributo no elemento
        if (mulher.checked){ // 'mulher.checked' serve para qundo for marcado o radios
            genero = 'Mulher'
            if (idade >= 0 && idade <= 10){
                img.setAttribute('src', 'imgs/img_1f.jpg')
            } else if (idade < 21){
                img.setAttribute('src', 'imgs/img_2f.jpg')
            } else if (idade < 50){
                img.setAttribute('src', 'imgs/img_3f.jpg')
            } else {
                img.setAttribute('src', 'imgs/img_4f.jpg')
            }
        } else if (homem.checked){
            genero = 'Homem'
            if (idade >= 0 && idade <= 10){
                img.setAttribute('src', 'imgs/img_1m.jpg')
            } else if (idade < 21){
                img.setAttribute('src', 'imgs/img_2m.jpg')
            } else if (idade < 50){
                img.setAttribute('src', 'imgs/img_3m.jpg')
            } else {
                img.setAttribute('src', 'imgs/img_4m.jpg')
            }
        }
        resultado.style.textAlign = 'center'
        resultado.innerHTML = `<p>É uma ${genero} com ${idade}</p>`
        resultado.appendChild(img) // 'appendChild()' serve para colocar um elemento depois dos outros
    }
}