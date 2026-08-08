const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const arquivoAnimais = path.join(__dirname, "animais.json");

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function lerAnimais() {
    try {
        if (!fs.existsSync(arquivoAnimais)) {
            fs.writeFileSync(arquivoAnimais, "[]", "utf8");
        }

        const dados = fs.readFileSync(arquivoAnimais, "utf8");
        return JSON.parse(dados);
    } catch (erro) {
        console.error("Erro ao ler animais.json:", erro);
        return [];
    }
}

function salvarAnimais(animais) {
    fs.writeFileSync(
        arquivoAnimais,
        JSON.stringify(animais, null, 2),
        "utf8"
    );
}

// GET - listar todos os animais
app.get("/animais", (req, res) => {
    res.json(lerAnimais());
});

// GET - buscar um animal pelo ID
app.get("/animais/:id", (req, res) => {
    const animais = lerAnimais();
    const id = Number(req.params.id);
    const animal = animais.find(a => a.id === id);

    if (!animal) {
        return res.status(404).json({
            mensagem: "Animal não encontrado."
        });
    }

    res.json(animal);
});

// POST - cadastrar animal
app.post("/animais", (req, res) => {
    const { nome, especie, idade, sexo, descricao, imagem } = req.body;

    if (!nome || !especie || !idade || !sexo) {
        return res.status(400).json({
            mensagem: "Preencha nome, espécie, idade e sexo."
        });
    }

    const animais = lerAnimais();

    const novoId =
        animais.length > 0
            ? Math.max(...animais.map(a => Number(a.id) || 0)) + 1
            : 1;

    const novoAnimal = {
        id: novoId,
        nome: String(nome).trim(),
        especie: String(especie).trim(),
        idade: String(idade).trim(),
        sexo: String(sexo).trim(),
        descricao: descricao ? String(descricao).trim() : "",
        imagem: imagem ? String(imagem).trim() : ""
    };

    animais.push(novoAnimal);
    salvarAnimais(animais);

    res.status(201).json({
        mensagem: "Animal cadastrado com sucesso!",
        animal: novoAnimal
    });
});

// DELETE - excluir animal
app.delete("/animais/:id", (req, res) => {
    const animais = lerAnimais();
    const id = Number(req.params.id);

    const animalExiste = animais.some(a => a.id === id);

    if (!animalExiste) {
        return res.status(404).json({
            mensagem: "Animal não encontrado."
        });
    }

    const novosAnimais = animais.filter(a => a.id !== id);
    salvarAnimais(novosAnimais);

    res.json({
        mensagem: "Animal removido com sucesso!"
    });
});

// Rota principal
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});