process.env.ARQUIVO_BANCO = ':memory:';

const request = require('supertest');
const app = require('../src/app');
const { fecharBanco } = require('../src/db');

afterAll(async () => {
  await fecharBanco();
});

function cadastrarLivro(dados) {
  return request(app).post('/livros').send(dados);
}

describe('cadastro de livros', () => {
  test('cadastra um livro válido e devolve 201', async () => {
    const resposta = await cadastrarLivro({
      titulo: 'Dom Casmurro',
      autor: 'Machado de Assis'
    });

    expect(resposta.status).toBe(201);
    expect(resposta.body.titulo).toBe('Dom Casmurro');
    expect(resposta.body.id).toBeDefined();
  });

  test('recusa um livro sem título e devolve 400', async () => {
    const resposta = await cadastrarLivro({ autor: 'Machado de Assis' });

    expect(resposta.status).toBe(400);
    expect(resposta.body.erro).toBe('Dados inválidos');
  });
});
//
describe('consulta e exclusão', () => {
  test('devolve 404 para um livro que não existe', async () => {
    const resposta = await request(app).get('/livros/9999');
    expect(resposta.status).toBe(404);
  });

  test('exclui um livro e depois não o encontra mais', async () => {
    const criado = await cadastrarLivro({
      titulo: 'O Cortiço',
      autor: 'Aluísio Azevedo'
    });
    const id = criado.body.id;

    const exclusao = await request(app).delete(`/livros/${id}`);
    expect(exclusao.status).toBe(204);

    const busca = await request(app).get(`/livros/${id}`);
    expect(busca.status).toBe(404);
  });
});

describe('rotas desconhecidas', () => {
  test('devolve 404 em formato JSON', async () => {
    const resposta = await request(app).get('/estante-que-nao-existe');
    expect(resposta.status).toBe(404);
    expect(resposta.body.erro).toBe('Rota não encontrada');
  });
});
