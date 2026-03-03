// 1. DECLARAÇÃO DE VARIÁVEIS 

function exercicioLet() {
    let idade = 25;
    let anoAtual = 2026;
    let anoNascimento = anoAtual - idade;
    
    const resultado = `Idade: ${idade} anos<br>Ano de nascimento: ${anoNascimento}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoLet', resultado);
    } else {
        console.log(resultado.replace(/<br>/g, '\n'));
    }
}

function exercicioConst() {
    const PI = 3.14159;
    let raio = 5;
    let area = PI * raio * raio;
    
    const resultado = `PI: ${PI}<br>Raio: ${raio}<br>Área do círculo: ${area.toFixed(2)}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoConst', resultado);
    } else {
        console.log(resultado.replace(/<br>/g, '\n'));
    }
}

function exercicioVar() {
    var nome = "João";
    let resultado = `Primeira declaração: ${nome}<br>`;
    
    var nome = "Maria"; 
    resultado += `Redeclarada: ${nome}<br>`;
    
    if (true) {
        var nome = "Pedro"; 
        resultado += `Dentro do bloco: ${nome}<br>`;
    }
    
    resultado += `Fora do bloco: ${nome}`;
    
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoVar', resultado);
    } else {
        console.log(resultado.replace(/<br>/g, '\n'));
    }
}

// Execução automática se rodar no terminal (Node.js)
if (typeof process !== 'undefined' && process.versions && process.versions.node) {
    console.log("=== EXERCÍCIOS: VARIÁVEIS ===");
    exercicioLet();
    exercicioConst();
    exercicioVar();
}
