function listar() {
    let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

    let div = document.getElementById("lista");
    div.innerHTML = "";

    clientes.forEach((c, index) => {
        div.innerHTML += `
            <p>
            Nome: ${c.nome}<br>
            Idade: ${c.idade}<br>
            CPF: ${c.cpf}<br>
            Endereço: ${c.endereco}<br>
            Cidade: ${c.cidade}<br>

            <button class="btn-excluir" onclick="excluir(${index})">❌</button>
            </p>
        `;
    });
}

function excluir(index) {
    if (!confirm("Deseja excluir este cliente?")) return;
    let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

    clientes.splice(index, 1);

    localStorage.setItem("clientes", JSON.stringify(clientes));

    listar();
}

window.onload = listar;