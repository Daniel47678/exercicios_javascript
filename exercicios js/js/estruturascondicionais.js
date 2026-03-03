// 3. ESTRUTURAS CONDICIONAIS IF 

function exercicioIfSimples() {
    let numero = 10;
    let resultado = `Número: ${numero}<br>`;
    
    if (numero > 0) {
        resultado += "O número é positivo!";
    }
    
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoIfSimples', resultado);
    } else {
        console.log(resultado.replace(/<br>/g, '\n'));
    }
}

function exercicioIfComposto() {
    let numero = 7;
    let resultado = `Número: ${numero}<br>`;
    
    if (numero % 2 === 0) {
        resultado += "O número é par!";
    } else {
        resultado += "O número é ímpar!";
    }
    
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoIfComposto', resultado);
    } else {
        console.log(resultado.replace(/<br>/g, '\n'));
    }
}

function exercicioTernario() {
    let idade = 18;
    let podeVotar = idade >= 16 ? "pode votar" : "não pode votar";
    
    const output = `Idade: ${idade} anos<br>Status: ${podeVotar}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoTernario', output);
    } else {
        console.log(output.replace(/<br>/g, '\n'));
    }
}

function exercicioIfBasico() {
    let nota = 8.5;
    let classificacao = "";
    
    if (nota >= 0 && nota < 5) {
        classificacao = "Ruim";
    } else if (nota >= 5 && nota < 7) {
        classificacao = "Regular";
    } else if (nota >= 7 && nota < 9) {
        classificacao = "Bom";
    } else if (nota >= 9 && nota <= 10) {
        classificacao = "Excelente";
    } else {
        classificacao = "Nota inválida";
    }
    
    const output = `Nota: ${nota}<br>Classificação: ${classificacao}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoIfBasico', output);
    } else {
        console.log(output.replace(/<br>/g, '\n'));
    }
}

// Execução automática se rodar no terminal (Node.js)
if (typeof process !== 'undefined' && process.versions && process.versions.node) {
    console.log("=== EXERCÍCIOS: ESTRUTURAS CONDICIONAIS ===");
    exercicioIfSimples();
    exercicioIfComposto();
    exercicioTernario();
    exercicioIfBasico();
}
