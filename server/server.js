const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

const caminhoFicheiro = path.join(__dirname, 'filmes.json');

let filmes = JSON.parse(
  fs.readFileSync(caminhoFicheiro, 'utf8')
);


function save() {
  fs.writeFileSync(
    caminhoFicheiro,
    JSON.stringify(filmes, null, 2)
  );
}

app.get('/api/filmes', (req, res) => {
  res.json(filmes);
});


app.get('/api/filmes/estatisticas', (req, res) => {
  const total = filmes.length;

  // Contar quantos filmes há de cada género
  const porGenero = {};
  filmes.forEach(filme => {
    porGenero[filme.genre] = (porGenero[filme.genre] || 0) + 1;
  });


  const somaAnos = filmes.reduce((soma, filme) => soma + filme.year, 0);
  const mediaAno = total > 0
    ? Math.round((somaAnos / total) * 10) / 10
    : 0;

  res.json({ total, porGenero, mediaAno });
});

app.post('/api/filmes', (req, res) => {
  const {
    name,
    genre,
    year,
    Description
  } = req.body;
  const generosPermitidos = ['Ação', 'Comédia', 'Drama', 'Sci-Fi', 'Terror', 'Romance'];

 
  if (
    !name ||
    !genre ||
    !generosPermitidos.includes(genre) ||
    year === undefined ||
    year === '' ||
    !Number.isFinite(Number(year)) ||
    Number(year) < 0
  ) {
    return res.status(400).json({
      error: 'Name, genre and a valid year are required.'
    });
  }


  const novoFilme = {
    id: filmes.length > 0
      ? Math.max(...filmes.map(f => f.id)) + 1
      : 1,
    name: name.trim(),
    genre,
    year: Number(year),
    Description: Description || ''
  };

  filmes.push(novoFilme);


  save();

  res.status(201).json(novoFilme);
});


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

  save();

  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});