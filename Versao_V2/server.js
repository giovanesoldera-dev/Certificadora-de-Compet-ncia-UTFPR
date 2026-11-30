const express = require('express');
const app = express();

const livros = [
  { id: 1, titulo: 'Dom Casmurro', autor: 'Machado de Assis' },
  { id: 2, titulo: 'O Cortiço', autor: 'Aluísio Azevedo' },
  { id: 3, titulo: 'Vidas Secas', autor: 'Graciliano Ramos' }
];

app.get('/status', (req, res) => {
  res.json({ ok: true, mensagem: 'API da biblioteca funcionando' });
});

app.get('/livros', (req, res) => {
  const { autor } = req.query;

  if (autor) {
    const filtrados = livros.filter((livro) =>
      livro.autor.toLowerCase().includes(autor.toLowerCase())
    );
    return res.json(filtrados);
  }

  res.json(livros);
});

app.get('/livros/:id', (req, res) => {
  const id = Number(req.params.id);
  const livro = livros.find((l) => l.id === id);

  if (!livro) {
    return res.status(404).json({ erro: 'Livro não encontrado' });
  }

  res.json(livro);
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
