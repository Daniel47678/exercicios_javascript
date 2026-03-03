// 2. OPERADORES ARITMÉTICOS 

function exercicioSoma() {
    let a = 15, b = 4;
    let resultado = a + b;
    
    const output = `${a} + ${b} = ${resultado}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoSoma', output);
    } else {
        console.log(output);
    }
}

function exercicioSubtracao() {
    let a = 15, b = 4;
    let resultado = a - b;
    
    const output = `${a} - ${b} = ${resultado}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoSubtracao', output);
    } else {
        console.log(output);
    }
}

function exercicioMultiplicacao() {
    let a = 15, b = 4;
    let resultado = a * b;
    
    const output = `${a} × ${b} = ${resultado}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoMultiplicacao', output);
    } else {
        console.log(output);
    }
}

function exercicioDivisao() {
    let a = 15, b = 4;
    let resultado = a / b;
    
    const output = `${a} ÷ ${b} = ${resultado.toFixed(2)}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoDivisao', output);
    } else {
        console.log(output);
    }
}

function exercicioResto() {
    let a = 15, b = 4;
    let resultado = a % b;
    
    const output = `Resto de ${a} ÷ ${b} = ${resultado}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoResto', output);
    } else {
        console.log(output);
    }
}

function exercicioPotencia() {
    let a = 15, b = 4;
    let resultado = Math.pow(a, b);
    
    const output = `${a} ^ ${b} = ${resultado}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoPotencia', output);
    } else {
        console.log(output);
    }
}

function exercicioRaiz() {
    let a = 15;
    let resultado = Math.sqrt(a);
    
    const output = `√${a} = ${resultado.toFixed(4)}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoRaiz', output);
    } else {
        console.log(output);
    }
}

// Execução automática se rodar no terminal (Node.js)
if (typeof process !== 'undefined' && process.versions && process.versions.node) {
    console.log("=== EXERCÍCIOS: OPERADORES ARITMÉTICOS ===");
    exercicioSoma();
    exercicioSubtracao();
    exercicioMultiplicacao();
    exercicioDivisao();
    exercicioResto();
    exercicioPotencia();
    exercicioRaiz();
}
