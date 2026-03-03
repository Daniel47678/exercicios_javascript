// 8. VETORES 

function exercicioBuscaVetor() {
    let numeros = [3, 7, 1, 9, 4, 2, 8];
    let busca = 7;
    let encontrado = false;
    let posicao = -1;
    
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] === busca) {
            encontrado = true;
            posicao = i;
            break;
        }
    }
    
    let resultado = `Array: [${numeros}]<br>Buscando número: ${busca}<br>`;
    
    if (encontrado) {
        resultado += `Número encontrado na posição ${posicao}!`;
    } else {
        resultado += "Número não encontrado!";
    }
    
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoBuscaVetor', resultado);
    } else {
        console.log(resultado.replace(/<br>/g, '\n'));
    }
}

function exercicioSomaVetor() {
    let numeros = [10, 20, 30, 40, 50];
    let soma = 0;
    
    for (let i = 0; i < numeros.length; i++) {
        soma += numeros[i];
    }
    
    const output = `Array: [${numeros}]<br>Soma dos elementos: ${soma}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoSomaVetor', output);
    } else {
        console.log(output.replace(/<br>/g, '\n'));
    }
}

// Execução automática se rodar no terminal (Node.js)
if (typeof process !== 'undefined' && process.versions && process.versions.node) {
    console.log("=== EXERCÍCIOS: VETORES ===");
    exercicioBuscaVetor();
    exercicioSomaVetor();
}
