function salvar() {

    let nome = document.getElementById("nome").value;
    let idade = document.getElementById("idade").value;
    let cpf = document.getElementById("cpf").value;
    let endereco = document.getElementById("endereco").value;
    let cidade = document.getElementById("cidade").value;

    // validação
    if(nome === "" || idade === "" || cpf === "" || endereco === "" || cidade === ""){
        alert("Preencha todos os campos!");
        return;
    }

    let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

    clientes.push({
        nome: nome,
        idade: idade,
        cpf: cpf,
        endereco: endereco,
        cidade: cidade
    });

    localStorage.setItem("clientes", JSON.stringify(clientes));

    alert("Cliente salvo com sucesso!");

    // limpar campos
    document.getElementById("nome").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("cpf").value = "";
    document.getElementById("endereco").value = "";
    document.getElementById("cidade").value = "";
}
function sair() {
    window.location.href = "home.html";
}