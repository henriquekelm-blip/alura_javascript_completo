function saudacao() {
    console.log('Eai, beleza?')
}

//setTimeout(saudacao, 2000) // mili segundos

let contador = 0

const id = setInterval(() => {
    contador++
    console.log('Tempo decorrido (em segundos):', contador)
    if(contador == 10) {
    clearInterval(id)
    }
}, 1000)