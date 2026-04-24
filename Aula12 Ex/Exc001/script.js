function carregar() {
    var msg = document.getElementById('msg')
    var img = document.getElementById('foto')
    var data = new Date()
    var hora = data.getHours()
    var min = data.getMinutes()
    var seg = data.getSeconds()

    msg.innerHTML = `Agora são ${hora}h`

    if (hora >= 0 && hora < 12){
        img.src = 'imgs/img_001.jpg'
        document.body.style.background = '#e2cd9f'
    } else if (hora >=12 && hora < 18){
        img.src = 'imgs/img_002.jpg'
        document.body.style.background = '#b9846f'
    } else {
        img.src = 'imgs/img_003.jpg'
        document.body.style.background = '#515154'
    }
}