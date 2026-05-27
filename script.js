let produtos = [];
let soma = 0;


for (let i = 0; i < 5; i++) {
    let nome;
 

    while (true){
        nome = prompt("Digite o nome do produto:");


        if (nome.trim() == "") {
            alert("nome do produto invalido");
     }else {
        break; 
     }
    }
       
   let preco;


    while (true){
        preco = Number(prompt("Digite o preço do produto:"));


        if (isNaN(preco)) {
            alert("Isso não é um preço válido");
     }else {
        break; 
     }
    }


    produtos[i] = {
        produtoNome: nome,
        produtoPreco: preco,
   
    }
}



let produtoCaro = produtos[0];

for (let i = 1; i < produtos.length; i++) {
    if (produtos[i].produtoPreco > produtoMaisCaro.produtoPreco) {
        produtoMaisCaro = produtos[i];
    }
}

let produtoBarato = produtos[0];

for (let i = 1; i < produtos.length; i++) {
    if (produtos[i].produtoPreco < produtoMaisBarato.produtoPreco) {
        produtoMaisBarato = produtos[i];
    }
}

alert("O produto mais caro é: " + produtoCaro.produtoNome + " com o preço de R$" + produtoCaro.produtoPreco);
alert("O produto mais barato é: " + produtoBarato.produtoNome + " com o preço de R$" + produtoBarato.produtoPreco);
