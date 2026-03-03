// 4. OPERADORES RELACIONAIS 

function exercicioMaior() {
    let a = 15, b = 4;
    let resultado = a > b;
    
    const output = `${a} > ${b} = ${resultado}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoMaior', output);
    } else {
        console.log(output);
    }
}

function exercicioMenor() {
    let a = 15, b = 4;
    let resultado = a < b;
    
    const output = `${a} < ${b} = ${resultado}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoMenor', output);
    } else {
        console.log(output);
    }
}

function exercicioMaiorIgual() {
    let a = 15, b = 10;
    let resultado = a >= b;
    
    const output = `${a} >= ${b} = ${resultado}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoMaiorIgual', output);
    } else {
        console.log(output);
    }
}

function exercicioMenorIgual() {
    let a = 15, b = 10;
    let resultado = a <= b;
    
    const output = `${a} <= ${b} = ${resultado}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoMenorIgual', output);
    } else {
        console.log(output);
    }
}

function exercicioIgual() {
    let a = 15, b = 15;
    let resultado = a == b;
    
    const output = `${a} == ${b} = ${resultado}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoIgual', output);
    } else {
        console.log(output);
    }
}

function exercicioDiferente() {
    let a = 15, b = 4;
    let resultado = a != b;
    
    const output = `${a} != ${b} = ${resultado}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoDiferente', output);
    } else {
        console.log(output);
    }
}

// Execução automática se rodar no terminal (Node.js)
if (typeof process !== 'undefined' && process.versions && process.versions.node) {
    console.log("=== EXERCÍCIOS: OPERADORES RELACIONAIS ===");
    exercicioMaior();
    exercicioMenor();
    exercicioMaiorIgual();
    exercicioMenorIgual();
    exercicioIgual();
    exercicioDiferente();
}
