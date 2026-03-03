// 5. OPERADORES LÓGICOS 

function exercicioAnd() {
    let a = 15, b = 4;
    let condicao1 = a > b;
    let condicao2 = a < 20;
    let resultado = condicao1 && condicao2;
    
    const output = `${a} > ${b} (${condicao1}) E ${a} < 20 (${condicao2}) = ${resultado}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoAnd', output);
    } else {
        console.log(output);
    }
}

function exercicioOr() {
    let a = 15, b = 4;
    let condicao1 = a < b;
    let condicao2 = a > 10;
    let resultado = condicao1 || condicao2;
    
    const output = `${a} < ${b} (${condicao1}) OU ${a} > 10 (${condicao2}) = ${resultado}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoOr', output);
    } else {
        console.log(output);
    }
}

function exercicioNot() {
    let a = 15, b = 10;
    let igualdade = a == b;
    let resultado = !igualdade;
    
    const output = `${a} == ${b} (${igualdade})<br>!(${a} == ${b}) = ${resultado}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoNot', output);
    } else {
        console.log(output.replace(/<br>/g, '\n'));
    }
}

// Execução automática se rodar no terminal (Node.js)
if (typeof process !== 'undefined' && process.versions && process.versions.node) {
    console.log("=== EXERCÍCIOS: OPERADORES LÓGICOS ===");
    exercicioAnd();
    exercicioOr();
    exercicioNot();
}
