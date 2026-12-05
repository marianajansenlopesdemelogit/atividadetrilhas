// pegando os elementos do formulário
const formulario = document.getElementById("formulario");
const campoNascimento = document.getElementById("nascimento");
const campoCpf = document.getElementById("cpf");
const campoEmail = document.getElementById("email");
const campoTelefone = document.getElementById("telefone");

// funções para mostrar e limpar erro 
function mostrarErro(campo, idErro, mensagem) {
    campo.classList.add("invalido");
    document.getElementById(idErro).textContent = mensagem;
}

function limparErro(campo, idErro) {
    campo.classList.remove("invalido");
    document.getElementById(idErro).textContent = "";
}

// validar telefone 
// precisa ter ddd, número e não pode ter letras
function validarTelefone() {
    const texto = campoTelefone.value.trim();
    const numeros = texto.replace(/[()\s-]/g, "");
    const soTemNumeros = /^\d+$/.test(numeros);

    if (!soTemNumeros || (numeros.length !== 10 && numeros.length !== 11)) {
        mostrarErro(campoTelefone, "erro-telefone", "Insira um número de telefone válido");
        return false;
    }
    limparErro(campoTelefone, "erro-telefone");
    return true;
}

// validação do e-mail 
// precisa ter texto, um @ e um dominio .com
function validarEmail() {
    const texto = campoEmail.value.trim();
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!formatoEmail.test(texto)) {
        mostrarErro(campoEmail, "erro-email", "Insira um e-mail válido");
        return false;
    }
    limparErro(campoEmail, "erro-email");
    return true;
}

// validação do CPF
// precisa ter 11 números e ser escrito com . e com - nos dois numeros do fim
function validarCpf() {
    const texto = campoCpf.value.trim();
    const cpf = texto.replace(/[.-]/g, "");

    if (!/^\d{11}$/.test(cpf)) {
        mostrarErro(campoCpf, "erro-cpf", "O CPF deve ter 11 números");
        return false;
    }

    if (/^(\d)\1{10}$/.test(cpf)) {
        mostrarErro(campoCpf, "erro-cpf", "Insira um CPF válido");
        return false;
    }

    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += Number(cpf[i]) * (10 - i);
    }
    let digito1 = (soma * 10) % 11;
    if (digito1 === 10) {
        digito1 = 0;
    }

    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += Number(cpf[i]) * (11 - i);
    }
    let digito2 = (soma * 10) % 11;
    if (digito2 === 10) {
        digito2 = 0;
    }
    if (digito1 !== Number(cpf[9]) || digito2 !== Number(cpf[10])) {
        mostrarErro(campoCpf, "erro-cpf", "Insira um CPF válido");
        return false;
    }

    limparErro(campoCpf, "erro-cpf");
    return true;
}

// validação da data de nascimento
// precisa de uma data que existe e não pode ser no futuro
function validarNascimento() {
    const texto = campoNascimento.value.trim();

    // o formato de dia/mes/ano
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(texto)) {
        mostrarErro(campoNascimento, "erro-nascimento", "Digite a data no formato dd/mm/aaaa");
        return false;
    }

    const partes = texto.split("/");
    const dia = Number(partes[0]);
    const mes = Number(partes[1]);
    const ano = Number(partes[2]);
    const data = new Date(ano, mes - 1, dia);
    const dataExiste =
        data.getFullYear() === ano &&
        data.getMonth() === mes - 1 &&
        data.getDate() === dia;

    if (!dataExiste || ano < 1900) {
        mostrarErro(campoNascimento, "erro-nascimento", "Insira uma data de nascimento que exista");
        return false;
    }

    const hoje = new Date();
    if (data > hoje) {
        mostrarErro(campoNascimento, "erro-nascimento", "A data de nascimento não pode estar no futuro");
        return false;
    }

    limparErro(campoNascimento, "erro-nascimento");
    return true;
}

// quando valida cada campo
// ao sair do campo, confere o que foi digitado
campoNascimento.addEventListener("blur", validarNascimento);
campoCpf.addEventListener("blur", validarCpf);
campoEmail.addEventListener("blur", validarEmail);
campoTelefone.addEventListener("blur", validarTelefone);
campoNascimento.addEventListener("input", function () {
    limparErro(campoNascimento, "erro-nascimento");
});
campoCpf.addEventListener("input", function () {
    limparErro(campoCpf, "erro-cpf");
});
campoEmail.addEventListener("input", function () {
    limparErro(campoEmail, "erro-email");
});
campoTelefone.addEventListener("input", function () {
    limparErro(campoTelefone, "erro-telefone");
});


formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    // roda as validações sem parar na primeira vez que falhar
    // desse jeito os erros aparecem de uma vez
    const nascimentoOk = validarNascimento();
    const cpfOk = validarCpf();
    const emailOk = validarEmail();
    const telefoneOk = validarTelefone();

    if (nascimentoOk && cpfOk && emailOk && telefoneOk) {
        alert("Inscrição realizada com sucesso!");
        formulario.reset();
    }
});
formulario.addEventListener("reset", function () {
    limparErro(campoNascimento, "erro-nascimento");
    limparErro(campoCpf, "erro-cpf");
    limparErro(campoEmail, "erro-email");
    limparErro(campoTelefone, "erro-telefone");
});
