const express = require('express');
const repositorio = require('../repositorio/livros');
const { validarLivro } = require('../middlewares/validacao');

const router = express.Router();

router.get('/', async (req, res) => {
  const livros = await repositorio.listar(req.query.autor);
  res.json(livros);
});

router.get('/:id', async (req, res) => {
  const livro = await repositorio.buscarPorId(req.params.id);

  if (!livro) {
    return res.status(404).json({ erro: 'Livro não encontrado' });
  }

  res.json(livro);
});

router.post('/', validarLivro, async (req, res) => {
  const { titulo, autor } = req.body;
  const novo = await repositorio.criar(titulo, autor);
  res.status(201).json(novo);
});

router.put('/:id', validarLivro, async (req, res) => {
  const { titulo, autor } = req.body;
  const livro = await repositorio.atualizar(req.params.id, titulo, autor);

  if (!livro) {
    return res.status(404).json({ erro: 'Livro não encontrado' });
  }

  res.json(livro);
});

router.delete('/:id', async (req, res) => {
  const excluiu = await repositorio.excluir(req.params.id);

  if (!excluiu) {
    return res.status(404).json({ erro: 'Livro não encontrado' });
  }

  res.status(204).send();
});

module.exports = router;
