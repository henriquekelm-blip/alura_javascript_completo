// HOF -> Higher-Order Function === função que recebe outra função como parametro

function calcular(nuemro1, numero2, operacao) {

    return operacao(nuemro1, numero2)
}

function soma(num1, num2) {
    return num1 + num2
}

function divisao(num1, num2) {
    return num1 / num2
}

const resultadoSoma = calcular(3, 8, soma) // Soma é um callback
console.log('Resultado da soma:', resultadoSoma)

const resultadoDivisao = calcular(32, 8, divisao) // Divisão é um callback
console.log('Resultado da divisão:', resultadoDivisao)