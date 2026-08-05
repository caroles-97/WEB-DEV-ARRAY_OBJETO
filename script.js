const filmes = ["Harry Potter", "Miranha", "Toy Story"]
console.log(filmes[1])

// vamos usar "const" para prevenir problemas no cód
// const filmesModificado = filmes.map (function(filmeAtual, posicao) {
//     return `O filme ${filmeAtual} está na posição ${posicao}`
// })   - foi o que aprendemos no 1º semestre. Abaixo é o Array function: 

const filmesModificado = filmes.map ((filmeAtual, posicao) => `O filme ${filmeAtual} está na posição ${posicao}`)
// map é uma função que recebe outra função. Map sempre vai passar por todos. 

console.log(filmesModificado)
console.log(filmes)

const modificarFilmes = (listaFilmes) => listaFilmes.map(filmeAtual => filmeAtual.toUpperCase())

// no formato de função seria: 
function modificarFilmes2(listaDeFilmes){
    listaDeFilmes.map(function(filmeAtual){
        return filmeAtual.toUpperCase()
    })
}

// ARRAY - acessa por . 
// OBJETO - acessa por {}

// OBJETOS - guarda muita informações, arrays, funções. Para acessar a propridade do objeto ".propriedade"
const filmes3 = {
    titulo: "Miranha", 
    anoLancamento: 2026,
    diretor: "Tom Holland", 
    atores: ["Zendaya, Tom Holland"]
}

console.log(filmes3.diretor)


// Neste caso, em cada posição da Array, temos um objeto:
const filmes3 = 
[{ //POSIÇÃO 1 DO ARRAY
    titulo: "Miranha",
    anoLancamento: 2026,
    diretor: "Tom Holland",
    atores: ["Zendaya, Tom Holland"]
}, 
{titulo: "Avengers DoomsDay",
    anoLancamento:2026,
    diretor: "Irmãos Russo", 
    atores: ["Chris Evans","Homem de Ferro"]
}
]

console.log(filmes3[1].atores [0] )


// MAP VAI TRANSFORMA TUDO NA HORA DO HTML
const criarCard = listaFilmes => listaFilmes.map (filmeAtual => {
    return `<div>
    <h1> ${filmeAtual.titulo}</h1>
    <h3> ${filmeAtual.anoLancamento}</h3>
    </div>`
})


// function somar (a,b) {
//     return a + b
// }

// const somar2 = (a,b) => a+b //se a função tem somente 1 linha, não é necessário colocar o return
