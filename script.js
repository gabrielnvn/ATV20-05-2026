let digitos = [];

for (let i = 0; i < 5; i++) {
    let numberDigitado;

    while (true) {
        numberDigitado = Number(prompt(`Insira ${i+1} digíto`))
    
    if (isNaN(numberDigitado)) {
        alert("Digíto invalido");
    } else {
        break;
    }
    
    }
    
       digitos[i] = {
        numero: numberDigitado
       } 
    }

let mensagem = "Digítos digitados \n";

    for (let i = 0; i < 5; i++) {
        
        mensagem += `${i + 1}º número ${digitos[i].numero} \n`
        
    }
    alert(mensagem)