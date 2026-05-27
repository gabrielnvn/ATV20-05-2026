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
    let produtoCaro = produtos[0];
    let produtoBarato = produtos[0];

    for (let i = 0; i < produtos.length; i++) {
        
        if (produtos[i].precosDosProdutos > produtoCaro.precosDosProdutos) {
            produtoCaro = produtos[i];
        }
        if (produtos[i].precosDosProdutos < produtoBarato.precosDosProdutos) {
            produtoBarato = produtos[i];
        }
    }

    
    let mensagem = "Produtos \n\n"

    for (let i = 0; i < produtos.length; i++) {
    mensagem += (1 + i ) + "º produto " + produtos[i].produtosAdiciondo +  "\n";
    mensagem += "custa: " + produtos[i].precosDosProdutos.toFixed(2) + "\n";
    mensagem += "-_-_-_-_-_-_-_-_-_-_-_-_-_- \n";
        
    }
        
        mensagem += "Suas escolhas custaram " + soma.toFixed(2) + " Reais. \n";
        mensagem += "O produto mais caro é o/a "  + produtoCaro.produtosAdiciondo + ", que custa R$ " + produtoCaro.precosDosProdutos.toFixed(2) + "\n";
        mensagem += "O produto mais barato é o/a  " + produtoBarato.produtosAdiciondo + " Reais. " + produtoBarato.precosDosProdutos.toFixed(2) + "\n";
        alert(mensagem);
