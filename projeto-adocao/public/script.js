const API_URL = "/animais";

const formAnimal = document.getElementById("formAnimal");
const listaAnimais = document.getElementById("listaAnimais");
const mensagem = document.getElementById("mensagem");
const mensagemLista = document.getElementById("mensagemLista");

document.addEventListener("DOMContentLoaded", () => {
    carregarAnimais();
});

async function carregarAnimais() {
    try {
        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error("Não foi possível buscar os animais.");
        }

        const animais = await resposta.json();

        listaAnimais.innerHTML = "";

        if (animais.length === 0) {
            listaAnimais.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-info">
                        Nenhum animal cadastrado ainda.
                    </div>
                </div>
            `;
            return;
        }

        animais.forEach(animal => {
            const imagem = animal.imagem ||
                "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80";

            listaAnimais.innerHTML += `
                <div class="col-md-6 col-lg-4">
                    <div class="card-animal">

                        <img
                            src="${imagem}"
                            alt="Foto de ${escaparHTML(animal.nome)}"
                            onerror="this.src='https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80'"
                        >

                        <div class="card-conteudo">
                            <h4>${escaparHTML(animal.nome)}</h4>

                            <div class="info">
                                <strong>Espécie:</strong>
                                ${escaparHTML(animal.especie)}
                            </div>

                            <div class="info">
                                <strong>Idade:</strong>
                                ${escaparHTML(animal.idade)}
                            </div>

                            <div class="info">
                                <strong>Sexo:</strong>
                                ${escaparHTML(animal.sexo)}
                            </div>

                            <p class="descricao mt-3">
                                ${escaparHTML(animal.descricao || "Sem descrição.")}
                            </p>

                            <button
                                class="btn btn-outline-danger btn-sm btn-excluir"
                                onclick="excluirAnimal(${animal.id})"
                            >
                                Excluir
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });

    } catch (erro) {
        console.error(erro);

        mostrarMensagem(
            mensagemLista,
            "Não foi possível conectar com a API. Verifique se o servidor está rodando.",
            "danger"
        );
    }
}

formAnimal.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const animal = {
        nome: document.getElementById("nome").value,
        especie: document.getElementById("especie").value,
        idade: document.getElementById("idade").value,
        sexo: document.getElementById("sexo").value,
        descricao: document.getElementById("descricao").value,
        imagem: document.getElementById("imagem").value
    };

    try {
        const resposta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(animal)
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.mensagem || "Erro ao cadastrar.");
        }

        mostrarMensagem(
            mensagem,
            dados.mensagem,
            "success"
        );

        formAnimal.reset();

        await carregarAnimais();

    } catch (erro) {
        console.error(erro);

        mostrarMensagem(
            mensagem,
            erro.message || "Erro ao cadastrar animal.",
            "danger"
        );
    }
});

async function excluirAnimal(id) {
    const confirmar = confirm(
        "Tem certeza que deseja excluir este animal?"
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.mensagem || "Erro ao excluir.");
        }

        mostrarMensagem(
            mensagemLista,
            dados.mensagem,
            "success"
        );

        await carregarAnimais();

    } catch (erro) {
        console.error(erro);

        mostrarMensagem(
            mensagemLista,
            erro.message || "Erro ao excluir animal.",
            "danger"
        );
    }
}

function mostrarMensagem(elemento, texto, tipo) {
    elemento.className = `alert alert-${tipo}`;
    elemento.textContent = texto;

    setTimeout(() => {
        elemento.classList.add("d-none");
    }, 4000);
}

function escaparHTML(texto) {
    return String(texto)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}