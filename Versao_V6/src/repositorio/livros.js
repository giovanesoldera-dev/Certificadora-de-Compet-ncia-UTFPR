const { obterBanco } = require('../db');

async function listar(autor) {
  const db = await obterBanco();

  if (autor) {
    return db.all('SELECT * FROM livros WHERE autor LIKE ?', `%${autor}%`);
  }

  return db.all('SELECT * FROM livros');
}

async function buscarPorId(id) {
  const db = await obterBanco();
  return db.get('SELECT * FROM livros WHERE id = ?', id);
}

async function criar(titulo, autor) {
  const db = await obterBanco();
  const resultado = await db.run(
    'INSERT INTO livros (titulo, autor) VALUES (?, ?)',
    titulo, autor
  );
  return { id: resultado.lastID, titulo, autor };
}

async function atualizar(id, titulo, autor) {
  const db = await obterBanco();
  const resultado = await db.run(
    'UPDATE livros SET titulo = ?, autor = ? WHERE id = ?',
    titulo, autor, id
  );

  if (resultado.changes === 0) {
    return null;
  }

  return { id: Number(id), titulo, autor };
}

async function excluir(id) {
  const db = await obterBanco();
  const resultado = await db.run('DELETE FROM livros WHERE id = ?', id);
  return resultado.changes > 0;
}

module.exports = { listar, buscarPorId, criar, atualizar, excluir };
