const express = require('express');
const livrosRotas = require('./rotas/livros');
const swaggerUi = require('swagger-ui-express');
const documentacao = require('./openapi.json');

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

app.get('/status', (req, res) => {
  res.json({ ok: true, mensagem: 'API da biblioteca funcionando' });
});

app.use('/livros', livrosRotas);

app.use('/docs', swaggerUi.serve, swaggerUi.setup(documentacao));

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

app.use((erro, req, res, next) => {
  console.error(erro);
  res.status(500).json({ erro: 'Erro interno do servidor' });
});

module.exports = app;
