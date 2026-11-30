process.env.ARQUIVO_BANCO = ':memory:';

const request = require('supertest');
const app = require('../src/app');
const { fecharBanco } = require('../src/db');

afterAll(async () => {
  await fecharBanco();
});

describe('GET /status', () => {
  test('responde 200 e informa que a API está funcionando', async () => {
    const resposta = await request(app).get('/status');

    expect(resposta.status).toBe(200);
    expect(resposta.body.ok).toBe(true);
  });
});
