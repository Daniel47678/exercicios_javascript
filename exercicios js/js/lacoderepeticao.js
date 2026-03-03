// 7. LAÇOS DE REPETIÇÃO 

function exercicioWhile() {
    let i = 1;
    let resultado = "Contagem: ";
    
    while (i <= 5) {
        resultado += i + " ";
        i++;
    }
    
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoWhile', resultado);
    } else {
        console.log(resultado);
    }
}

function exercicioDoWhile() {
    let i = 1;
    let resultado = "Contagem: ";
    
    do {
        resultado += i + " ";
        i++;
    } while (i <= 5);
    
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoDoWhile', resultado);
    } else {
        console.log(resultado);
    }
}

function exercicioFor() {
    let soma = 0;
    
    for (let i = 1; i <= 10; i++) {
        soma += i;
    }
    
    const output = `Soma dos números de 1 a 10: ${soma}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoFor', output);
    } else {
        console.log(output);
    }
}

function exercicioMap() {
    let numeros = [1, 2, 3, 4, 5];
    let dobrados = numeros.map(num => num * 2);
    
    const output = `Array original: [${numeros}]<br>Array dobrado: [${dobrados}]`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoMap', output);
    } else {
        console.log(output.replace(/<br>/g, '\n'));
    }
}

function exercicioForEach() {
    let letras = ['A', 'B', 'C', 'D'];
    let resultado = "Elementos do array: ";
    
    letras.forEach((letra, index) => {
        resultado += `${letra} `;
        if (index < letras.length - 1) resultado += "| ";
    });
    
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoForEach', resultado);
    } else {
        console.log(resultado);
    }
}

// Execução automática se rodar no terminal (Node.js)
if (typeof process !== 'undefined' && process.versions && process.versions.node) {
    console.log("=== EXERCÍCIOS: LAÇOS DE REPETIÇÃO ===");
    exercicioWhile();
    exercicioDoWhile();
    exercicioFor();
    exercicioMap();
    exercicioForEach();
}
