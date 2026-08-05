// Crie um array preços e aplique 10% de desconto em cada preço. Const precos = [29.9, 150,45.5, 8 , 320, 99.99]

const precos = [29.9, 150, 45.5, 8, 320, 99.99];

function precoDescontado(precos){
    return precos.map(function(precoAtual) {
        return precoAtual * 0.9
    })
}

console.log(precoDescontado(precos))

// Abaixo é o Array function: checar na resolução feita em sala de aula
const aplicarDesconto = (listaDePrecos) => listaDePrecos.map((preco) => preco * 0.9); 
console.log(aplicarDesconto(precos));
