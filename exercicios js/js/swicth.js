// 6. SWITCH 

function exercicioSwitch() {
    let dia = 3;
    let nomeDia = "";
    
    switch(dia) {
        case 1:
            nomeDia = "Domingo";
            break;
        case 2:
            nomeDia = "Segunda-feira";
            break;
        case 3:
            nomeDia = "Terça-feira";
            break;
        case 4:
            nomeDia = "Quarta-feira";
            break;
        case 5:
            nomeDia = "Quinta-feira";
            break;
        case 6:
            nomeDia = "Sexta-feira";
            break;
        case 7:
            nomeDia = "Sábado";
            break;
        default:
            nomeDia = "Dia inválido";
    }
    
    const output = `Número: ${dia}<br>Dia da semana: ${nomeDia}`;
    if (typeof exibirResultado === 'function') {
        exibirResultado('resultadoSwitch', output);
    } else {
        console.log(output.replace(/<br>/g, '\n'));
    }
}

// Execução automática se rodar no terminal (Node.js)
if (typeof process !== 'undefined' && process.versions && process.versions.node) {
    console.log("=== EXERCÍCIOS: SWITCH ===");
    exercicioSwitch();
}
