const express = require('express');
const app = express();

app.get('/status', (req, res)=>{
	res.json({ ok:true, mensagem:'API da biblioteca funcionando'});
});

app.listen(3000,()=>{
	console.log('Servidor rodando em http://localhost:3000');
});
