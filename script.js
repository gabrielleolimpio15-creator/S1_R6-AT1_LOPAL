let numeros = [];

for (let i = 0; i < 5; i++) {



    while (true) {
        numeros[i] = prompt("Digite os números  ");

        
        if (numeros[i].trim() == "") {
            alert("Número inválido" );
        } else {
            break; // Vai "brecar" o looping   
        }
    }
}

// \n quebra a linha no alert!
let mensagem = " === NÚMEROS === \n\n";

for (let i = 0; i < numeros.length; i++) {
    mensagem += "numeros selecionado: " + numeros[i] + "\n";
    mensagem += "-----------------------\n";



}
alert(mensagem);



