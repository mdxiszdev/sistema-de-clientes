function buscar() {
    let nomeBusca = document.getElementById("busca").value.toLowerCase();

    let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

    let div = document.getElementById("resultado");
    div.innerHTML = "";

    let encontrados = clientes
        .map((c, index) => ({...c, index}))
        .filter(c => c.nome.toLowerCase().includes(nomeBusca));

    if (encontrados.length === 0) {
        div.innerHTML = "<p>Nenhum cliente encontrado</p>";
        return;
    }

    encontrados.forEach(c => {
        div.innerHTML += `
            <p>
            Nome: ${c.nome}<br>
            Idade: ${c.idade}<br>
            CPF: ${c.cpf}<br>
            Endereço: ${c.endereco}<br>
            Cidade: ${c.cidade}<br>

            <button class="btn-excluir" onclick="excluir(${c.index})">❌</button>
            </p>
        `;
    });
}

function excluir(index) {
    if (!confirm("Deseja excluir este cliente?")) return;

    let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

    clientes.splice(index, 1);

    localStorage.setItem("clientes", JSON.stringify(clientes));

    buscar(); // atualiza a busca
}