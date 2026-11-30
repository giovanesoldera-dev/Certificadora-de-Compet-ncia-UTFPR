const express = require('express');
const app = express();

app.use(express.json());

const livros = [
  { id: 1, titulo: 'Dom Casmurro', autor: 'Machado de Assis' },
  { id: 2, titulo: 'O Cortiço', autor: 'Aluísio Azevedo' },
  { id: 3, titulo: 'Vidas Secas', autor: 'Graciliano Ramos' }
];
let proximoId = livros.length + 1;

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

app.post('/livros', (req, res) => {
  const { titulo, autor } = req.body;
  const novo = { id: proximoId++, titulo, autor };
  livros.push(novo);
  res.status(201).json(novo);
});

app.put('/livros/:id', (req, res) => {
  const id = Number(req.params.id);
  const livro = livros.find((l) => l.id === id);

  if (!livro) {
    return res.status(404).json({ erro: 'Livro não encontrado' });
  }

  const { titulo, autor } = req.body;
  livro.titulo = titulo;
  livro.autor = autor;
  res.json(livro);
});

app.delete('/livros/:id', (req, res) => {
  const id = Number(req.params.id);
  const posicao = livros.findIndex((l) => l.id === id);

  if (posicao === -1) {
    return res.status(404).json({ erro: 'Livro não encontrado' });
  }

  livros.splice(posicao, 1);
  res.status(204).send();
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
