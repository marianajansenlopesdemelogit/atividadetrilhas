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
