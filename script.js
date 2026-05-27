let produtos = [];
let soma = 0; 
let produtoDigitados;
let precoProdutos;

for (let i = 0; i < 5; i++) {
    

    while (true) {
        produtoDigitados = prompt(" Digite um produto alimentício:");

        if (produtoDigitados.trim() == "") {
            alert("Digite algum produto!!");
            
        } else {
            break;
        }
    }

    while (true) {
        precoProdutos = Number(prompt("Qual é os preços do produto ? "));

        if (isNaN(precoProdutos)) {
            alert("Digite apenas numeros!!");

        } else {
            soma = soma + precoProdutos
            break;
            
        }
    }

     produtos[i] = {
        produtosAdiciondo: produtoDigitados,
        precosDosProdutos: precoProdutos
     };
      
}
    let mensagem = "Produtos \n\n"

    for (let i = 0; i < produtos.length; i++) {
    mensagem += (1 + i ) + "º produto" + produtos[i].produtosAdiciondo +  "\n";
    mensagem += "custa:" + produtos[i].precosDosProdutos.toFixed(2) + "\n";
    mensagem += "-_-_-_-_-_-_-_-_-_-_-_-_-_- \n";
        
    }
        
        mensagem += "suas escolhas custaram" + soma.toFixed(2) + "Reais.";
        alert(mensagem);
