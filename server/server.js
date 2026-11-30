
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Ler os filmes do ficheiro JSON
const caminhoFicheiro = path.join(__dirname, 'filmes.json');

let filmes = JSON.parse(
  fs.readFileSync(caminhoFicheiro, 'utf8')
);

// Função para guardar os filmes
function save() {
  fs.writeFileSync(
    caminhoFicheiro,
    JSON.stringify(filmes, null, 2)
  );
}

// GET - Mostrar todos os filmes
app.get('/api/filmes', (req, res) => {
  res.json(filmes);
});

// POST - Adicionar um filme
app.post('/api/filmes', (req, res) => {
  const {
    nome,
    genero,
    dataLancamento,
    duracao,
    descricao
  } = req.body;

  // Validar os dados
  if (
    !nome ||
    !genero ||
    duracao === undefined ||
    duracao === '' ||
    !Number.isFinite(Number(duracao)) ||
    Number(duracao) < 0
  ) {
    return res.status(400).json({
      error: 'Nome, género e duração válida são obrigatórios.'
    });
  }

  // Criar novo filme
  const novoFilme = {
    id: filmes.length > 0
      ? Math.max(...filmes.map(f => f.id)) + 1
      : 1,
    nome: nome.trim(),
    genero,
    dataLancamento: dataLancamento || '',
    duracao: Number(duracao),
    descricao: descricao || ''
  };

  filmes.push(novoFilme);

  // Guardar no JSON
  save();

  res.status(201).json(novoFilme);
});

// DELETE - Apagar um filme
app.delete('/api/filmes/:id', (req, res) => {
  const id = Number(req.params.id);

  const indice = filmes.findIndex(
    filme => filme.id === id
  );

  if (indice === -1) {
    return res.status(404).json({
      error: 'Filme não encontrado.'
    });
  }

  filmes.splice(indice, 1);

  // Guardar alterações
  save();

  res.status(204).end();
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});
