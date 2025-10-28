const pessoa = {
    nome: 'Ana',
    idade: 26,
    temCNH: true
}

pessoa.sobrenome = 'Paula'

console.log('Nome: ', pessoa.nome)
console.log('Sobrenome: ', pessoa.sobrenome)

const livro = {
    titulo: 'O Hobbit',
    autor: 'J. R. R. Tolken',
    paginas: 310
}

livro.publicado = true
livro.idiomas = [
    'Inglês', 'Português', 'Espanhol'
]

console.log('Titulo do Livro ', livro.titulo)
console.log('Sobrenome: ', livro.autor)
console.log('Nome: ', livro.idiomas)

livro.idiomas.push('Mandarim')
livro.idiomas.push('Francês')

console.log('Livro antes: ', livro)

delete livro.paginas

console.log('Livro depois: ', livro)

console.log('Autor do livro: ', livro['autor'])
console.log('Editora: ', livro['editora'])

const autor = {
    nome: 'J R R Tolkien',
    nacionalidade: 'Britanico',
    idade: 98,
    livros: [livro]
}

console.log('Autor', autor)

livro.autor = autor

console.log(livro)

livro.autor.nome
livro.autor.nacionalidade