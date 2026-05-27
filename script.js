personagem = [];


for (let i = 0; i < 1; i++) {
    let nome;


    while (true) {
        nome = prompt("Digite o nome do personagem:");

//trim remove os espaços em branco em uma variável 
        if (nome.trim() !== "") {
        alert("Nome invalido");
        } else {
            break;
        }
    }

let obra;
    while (true) { 
        obra = prompt("Digite a obra do personagem:");

        if (obra.trim() == "") {
            alert("Obra invalida");
        } else {
            break;
        }
    }
    let tipoDaObra;
    while (true) {
        tipoDaObra = prompt("Digite o tipo da obra do personagem:");
        if (tipoDaObra.trim() == "") {
            alert("Tipo da obra invalida");
        } else {
            break;
        }
    }   
     personagem[i] = {
        personagemNome: nome,
        personagemObra: obra,
        personagemTipo: tipoDaObra
    }
}
 let mensagem = "===PERSONAGEM ===\n\n";

   for (let i = 0; i < personagem.length; i++) {
mensagem += personagem[i].Nome + "\n";
mensagem += personagem[i].obra + "\n";
mensagem += personagem[i].tipoDaObra+ "\n";
 }
 alert(mensagem);   
