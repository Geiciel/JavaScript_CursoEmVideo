let num = [5, 3, 6, 7, 8]
num.sort()
num.push(4)
console.log(num)
console.log(`O vetor tem ${num.length} posições`)
console.log(`O primeiro valor do vetor é ${num[0]}`)

let pos = num.indexOf(6)
if (pos == -1){
    console.log('valor não encontrado')
} else {
    console.log(`O valor esta na posição ${pos}`)
}