function validarNOME() {
    let nome = document.getElementById("nome").value.trim();
    let mensagem = document.getElementById("mensagem");

    let partes = nome.split(/\s+/);

    if (partes.length < 2) {
        mensagem.innerHTML = "<span style='color:red'>Digite nome e sobrenome!</span>";
        return;
    }

    mensagem.innerHTML = "<span style='color:green'>Nome válido!</span>";
}

function validarCPF() {
    let cpf = document.getElementById("cpf").value;
    let mensagem = document.getElementById("mensagem");

    let cpfLimpo = cpf.replace(/\D/g, '');

    if (validarCPFAlgoritmo(cpfLimpo)) {
        mensagem.innerHTML = "<span style='color:green'>CPF válido!</span>";
    } else {
        mensagem.innerHTML = "<span style='color:red'>CPF inválido!</span>";
    }
}

// Algoritmo CPF
function validarCPFAlgoritmo(cpf) {
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

    let soma = 0;
    let resto;

    for (let i = 1; i <= 9; i++)
        soma += parseInt(cpf[i - 1]) * (11 - i);

    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;

    if (resto !== parseInt(cpf[9])) return false;

    soma = 0;

    for (let i = 1; i <= 10; i++)
        soma += parseInt(cpf[i - 1]) * (12 - i);

    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;

    if (resto !== parseInt(cpf[10])) return false;

    return true;
}

function toggleTema() {
    let body = document.body;

    if (body.classList.contains("escuro")) {
        body.classList.remove("escuro");
        body.classList.add("claro");
    } else {
        body.classList.remove("claro");
        body.classList.add("escuro");
    }
}