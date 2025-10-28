const frutas = ['Uva', 'Banana', 'Morango', 'Kiwi', 'Maça']

// Uva = 0
// Morango = 2

console.log(frutas)

//console.log('Primeira fruta: ', frutas[0])
//console.log('Ultima fruta: ', frutas[4])

//console.log('Total de frutas:', frutas.length)

//frutas.push('Melancia')

//console.log('Total de frutas depois de adicionar melancia:', frutas.length)

//console.log('Ultima fruta:', frutas[frutas.length - 1])

//frutas.splice(3, 1)

//onsole.log('Depois de remover:', frutas)

for(let i = 0; i < frutas.length; i++) {
    console.log('índice: ', i)
    console.log(frutas[i])
}

console.log('Usando ForEach:')

frutas.forEach((valor, indice) => {
    console.log('índice: ', indice, valor)
})

console.log('Usando for of:')
for(const fruta of frutas) {
    console.log('Fruta da vez: ', fruta)
}