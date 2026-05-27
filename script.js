let personagem = {
    nome: "",
    obra: "",
    tipo: ""
};
while (true) {
    personagem.nome = prompt("escolha um personagem");

    if (personagem.nome.trim() == "") {
        alert("Nome inválido")
    } else {
        break;
    }

}
while (true) {
    personagem.obra = prompt("Qual obra esse personagem fez?");
// Tirar os espaços em branco
    if (personagem.obra.trim() == "") {
        alert("Obra inválida")
    } else {
        break;
    }


}
while (true) {
    personagem.tipo = prompt("Qual é o tipo de filme ?");
// tirar os espaços em branco
    if (personagem.tipo.trim() == "") {
        alert("Obra inválida")
    } else {
        break;
    }

    
}
alert(`O nome do personagem é ${personagem.nome}, ele fez a obra* ${personagem.obra} e o tipo da obra é ${personagem.tipo}`);