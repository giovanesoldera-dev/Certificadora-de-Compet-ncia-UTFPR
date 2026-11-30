const express = require('express');
const app = express();

app.use(express.json());

const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

async function abrirBanco() {
  const db = await open({
    filename: 'biblioteca.db',
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS livros (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      autor TEXT NOT NULL
    )
  `);

  return db;
}

app.get('/livros', async (req, res) => {
  const { autor } = req.query;

  if (autor) {
    const filtrados = await db.all(
      'SELECT * FROM livros WHERE autor LIKE ?',
      `%${autor}%`
    );
    return res.json(filtrados);
  }

  const livros = await db.all('SELECT * FROM livros');
  res.json(livros);
});

app.get('/livros/:id', async (req, res) => {
  const livro = await db.get('SELECT * FROM livros WHERE id = ?', req.params.id);

  if (!livro) {
    return res.status(404).json({ erro: 'Livro não encontrado' });
  }

  res.json(livro);
});

app.post('/livros', async (req, res) => {
  const { titulo, autor } = req.body;
  const resultado = await db.run(
    'INSERT INTO livros (titulo, autor) VALUES (?, ?)',
    titulo, autor
  );
  res.status(201).json({ id: resultado.lastID, titulo, autor });
});

app.put('/livros/:id', async (req, res) => {
  const { titulo, autor } = req.body;
  const resultado = await db.run(
    'UPDATE livros SET titulo = ?, autor = ? WHERE id = ?',
    titulo, autor, req.params.id
  );

  if (resultado.changes === 0) {
    return res.status(404).json({ erro: 'Livro não encontrado' });
  }

  res.json({ id: Number(req.params.id), titulo, autor });
});

app.delete('/livros/:id', async (req, res) => {
  const resultado = await db.run('DELETE FROM livros WHERE id = ?', req.params.id);

  if (resultado.changes === 0) {
    return res.status(404).json({ erro: 'Livro não encontrado' });
  }

  res.status(204).send();
});

let db;

async function iniciar() {
  db = await abrirBanco();
  app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
  });
}

iniciar();
