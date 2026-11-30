const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

let conexao;

async function obterBanco() {
  if (!conexao) {
    conexao = await open({
      filename: process.env.ARQUIVO_BANCO || 'biblioteca.db',
      driver: sqlite3.Database
    });

    await conexao.exec(`
      CREATE TABLE IF NOT EXISTS livros (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        autor TEXT NOT NULL
      )
    `);
  }

  return conexao;
}

async function fecharBanco() {
  if (conexao) {
    await conexao.close();
    conexao = undefined;
  }
}

module.exports = { obterBanco, fecharBanco };

