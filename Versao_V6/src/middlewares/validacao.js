function validarLivro(req, res, next) {
  const { titulo, autor } = req.body ?? {};
  const erros = [];

  if (typeof titulo !== 'string' || titulo.trim() === '') {
    erros.push('O título é obrigatório e deve ser um texto.');
  }

  if (typeof autor !== 'string' || autor.trim() === '') {
    erros.push('O autor é obrigatório e deve ser um texto.');
  }

  if (erros.length > 0) {
    return res.status(400).json({ erro: 'Dados inválidos', detalhes: erros });
  }

  next();
}

module.exports = { validarLivro };
