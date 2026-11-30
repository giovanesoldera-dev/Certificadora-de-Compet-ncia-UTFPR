/* API na Prática: resumo e glossário de cada módulo.
   Chave = número do módulo. resumo = lista de ideias principais.
   glossario = lista de [termo, definição]. Texto entre crases vira trecho de código. */
window.RESUMOS = {
  "0": {
    resumo: [
      "Neste curso você usa três coisas: um editor de código (o caderno onde se escreve a receita), o Node.js (o fogão que executa a receita) e o terminal (o painel por onde damos ordens escrevendo texto).",
      "Instalamos a versão LTS do Node.js, que é a mais estável, e o Visual Studio Code como editor.",
      "O comando `node --version` mostra se o Node.js está instalado. Se o terminal disser que o comando não foi encontrado, feche o editor e abra de novo.",
      "Um programa é um arquivo de texto, como `ola.js`. Para executá-lo, digitamos `node ola.js` no terminal."
    ],
    glossario: [
      ["Editor de código", "Programa onde escrevemos e salvamos o código. No curso, usamos o Visual Studio Code. É o caderno onde fica a receita."],
      ["Node.js", "Programa que executa JavaScript fora do navegador. É o fogão que executa a receita, e é com ele que vamos criar o nosso servidor."],
      ["LTS", "Sigla de suporte de longa duração. É a versão do Node.js mais estável, a melhor para quem está aprendendo."],
      ["Terminal", "Área onde damos ordens ao computador escrevendo texto. Quando o cursor pisca, ele está esperando uma ordem."],
      ["Comando", "Uma ordem escrita no terminal, como `node --version`."],
      ["JavaScript", "A linguagem de programação usada no curso. Os arquivos terminam em `.js`."],
      ["`console.log`", "Instrução que escreve um texto na tela do terminal."],
      ["Pasta do projeto", "Pasta onde ficam todos os arquivos do curso. No exemplo, `api-biblioteca`."]
    ]
  },
  "1": {
    resumo: [
      "Na Web, quem pede é o cliente e quem guarda as coisas e responde é o servidor. O pedido se chama requisição, e o que volta se chama resposta.",
      "Cliente e servidor conversam em HTTP, um conjunto de regras. Uma requisição tem um método (o que fazer, como `GET` para buscar) e um caminho (onde, como `/livros/1`). Uma resposta tem um código de status (como foi) e o conteúdo.",
      "O Express é uma biblioteca que facilita criar um servidor. A linha `app.get('/status', ...)` diz o que fazer quando chegar um GET em /status.",
      "O servidor fica rodando no terminal, na porta 3000. Para parar, use Ctrl C. Depois de mudar o código, é preciso parar e rodar de novo."
    ],
    glossario: [
      ["Cliente", "Quem faz o pedido. Pode ser um navegador, um aplicativo ou outro programa. Na biblioteca, é a pessoa no balcão."],
      ["Servidor", "Computador ou programa que guarda as coisas, fica esperando pedidos e responde. Na biblioteca, é a atendente."],
      ["Requisição", "O pedido feito pelo cliente ao servidor."],
      ["Resposta", "O que o servidor devolve ao cliente depois de uma requisição."],
      ["HTTP", "O conjunto de regras da conversa entre cliente e servidor. Quando o endereço começa com https, o s indica que a conversa é protegida."],
      ["Método", "O verbo do pedido: o que o cliente quer fazer. `GET` quer dizer buscar uma informação."],
      ["Caminho", "O endereço do que se quer, como `/livros/1`."],
      ["Código de status", "Número da resposta que resume como foi o atendimento. `200` quer dizer que deu certo e `404`, que não foi encontrado."],
      ["Biblioteca (de código)", "Conjunto de código pronto, escrito por outras pessoas, que usamos no nosso programa. Não é a biblioteca do nosso exemplo."],
      ["Express", "Biblioteca que facilita muito a criação de um servidor com Node.js."],
      ["npm", "Gerenciador de pacotes que vem junto com o Node.js. Instala bibliotecas como o Express."],
      ["`package.json`", "Ficha de identificação do projeto: nome, versão e as ferramentas que ele usa."],
      ["Rota", "Endereço que o servidor sabe atender, como `/status`. Cada rota diz o que fazer quando chega um pedido."],
      ["Porta", "Número que identifica por onde o servidor atende, como o número do guichê. No curso, usamos a 3000."],
      ["`localhost`", "Nome que significa este mesmo computador."]
    ]
  },
  "2": {
    resumo: [
      "Rota é o endereço onde uma informação mora, a placa da seção. Uma URL tem três partes: o protocolo (`http`), o servidor (`localhost:3000`) e o caminho (`/livros`).",
      "A rota `GET /livros` devolve a lista de livros. Por enquanto, a lista fica escrita no código: os livros ficam entre colchetes, e cada livro é uma ficha entre chaves.",
      "O parâmetro de rota (`/livros/:id`) é um espaço em branco no endereço. O valor chega como texto, por isso usamos `Number` para transformá-lo em número. Se o livro não existe, a resposta é 404.",
      "A query string (`?autor=machado`) filtra a lista. Uma lista vazia não é erro: a resposta continua sendo 200.",
      "Os códigos de status se organizam pelo primeiro número: 2 deu certo, 4 é problema no pedido, 5 é problema no servidor. Para ver o código, usamos `curl -i` (no Windows, `curl.exe`)."
    ],
    glossario: [
      ["URL", "O endereço completo, formado por protocolo, servidor e caminho. Exemplo: `http://localhost:3000/livros`."],
      ["Lista", "Conjunto de itens entre colchetes, como a lista de livros."],
      ["Ficha (objeto)", "Conjunto de campos entre chaves que descreve um item. Cada livro tem `id`, `titulo` e `autor`."],
      ["`id`", "Número único de cada livro, que nunca se repete."],
      ["Parâmetro de rota", "Espaço em branco no endereço que muda a cada pedido, como o `:id` em `/livros/:id`."],
      ["Query string", "Parte da URL depois do ponto de interrogação, no formato nome=valor, usada para filtrar. Exemplo: `?autor=machado`."],
      ["200", "Código de que deu certo. Uma lista vazia também é 200: o pedido deu certo, só não há resultados."],
      ["404", "Código de não encontrado: o que foi pedido não existe."],
      ["400", "Código de pedido inválido. Vamos usá-lo no módulo 5."],
      ["500", "Código de erro interno: o problema foi do servidor."],
      ["`curl`", "Cliente de terminal que faz pedidos e mostra a resposta. Com `-i`, mostra também o código de status. No Windows, use `curl.exe`."]
    ]
  },
  "3": {
    resumo: [
      "JSON é uma forma de escrever uma ficha em texto: chaves para a ficha, aspas duplas nos nomes e nos textos, dois pontos entre o nome e o valor, vírgula entre os campos (nunca depois do último) e colchetes para listas. Números e true ou false ficam sem aspas.",
      "O POST entrega dados ao servidor. Os dados vão no corpo da requisição, em JSON, e a linha `express.json()` ensina o Express a lê-los. A resposta de sucesso é 201.",
      "O PUT substitui a ficha inteira, por isso precisa de todos os campos. O DELETE exclui e responde 204. Um livro que não existe resulta em 404.",
      "CRUD são as quatro operações básicas: Criar (POST), Ler (GET), Atualizar (PUT) e Excluir (DELETE). Por enquanto os livros ficam na memória e somem quando o servidor reinicia."
    ],
    glossario: [
      ["JSON", "Forma de escrever dados em texto, como uma ficha. Usa chaves, aspas duplas, dois pontos e vírgulas."],
      ["Corpo da requisição", "Conteúdo que o cliente envia junto com o pedido, como os dados de um livro novo."],
      ["`Content-Type`", "Linha do pedido que avisa ao servidor qual é o formato do corpo. Para JSON, `application/json`."],
      ["`express.json()`", "Linha que ensina o Express a ler o JSON que chega no corpo do pedido. Vem antes das rotas."],
      ["POST", "Método que entrega dados ao servidor para ele guardar, como o cadastro de um livro."],
      ["PUT", "Método que substitui a ficha inteira de um item. Por isso precisa de todos os campos."],
      ["DELETE", "Método que exclui um item. O endereço já diz qual."],
      ["201", "Código de criado: deu certo e o item foi cadastrado."],
      ["204", "Código de sem conteúdo: deu certo e não há nada para devolver. Usamos depois de excluir."],
      ["CRUD", "As quatro operações básicas: Criar, Ler, Atualizar e Excluir (Create, Read, Update e Delete)."],
      ["REST Client", "Extensão do editor que envia pedidos escritos em um arquivo `.http` e mostra a resposta."]
    ]
  },
  "4": {
    resumo: [
      "Dados na memória do programa somem quando ele para: é a lousa. Persistência é guardar os dados em um lugar que sobrevive, como o fichário. O banco de dados foi feito para isso.",
      "Um banco guarda dados em tabelas. As colunas são os campos, as linhas são os registros, e a chave primária (o `id`) identifica cada registro.",
      "O SQL é a língua do banco: `SELECT` lê, `INSERT` cria, `UPDATE` atualiza e `DELETE` exclui. Cuidado com o `WHERE`: sem ele, o `UPDATE` e o `DELETE` valem para todos os registros.",
      "Código assíncrono é pedir algo que demora e continuar trabalhando. A promessa é a senha de que o resultado vai chegar, `async` marca a função e `await` espera a promessa dentro dela.",
      "O SQLite guarda tudo em um arquivo (`biblioteca.db`). Nos comandos SQL usamos `?` para o banco colocar os valores com segurança. Ao reiniciar o servidor, os livros continuam lá."
    ],
    glossario: [
      ["Memória", "Onde o programa guarda os dados enquanto roda. É rápida, mas se apaga quando o programa para. É a lousa."],
      ["Disco", "Onde os dados ficam guardados mesmo com o programa parado ou o computador desligado. É o fichário."],
      ["Persistência", "Guardar dados em um lugar que sobrevive ao fim do programa."],
      ["Banco de dados", "Programa feito para guardar, organizar e buscar dados com segurança."],
      ["Tabela", "Como uma planilha do banco. A nossa se chama `livros`."],
      ["Campo", "Cada coluna de uma tabela, como `titulo` e `autor`."],
      ["Registro", "Cada linha de uma tabela, como um livro."],
      ["Chave primária", "Coluna que identifica cada registro com um número único, como o `id`."],
      ["SQL", "Língua usada para conversar com o banco: `SELECT` lê, `INSERT` cria, `UPDATE` atualiza e `DELETE` exclui."],
      ["`WHERE`", "Parte do comando SQL que diz qual registro será afetado. Sem ele, o `UPDATE` e o `DELETE` valem para todos."],
      ["SQLite", "Banco que guarda tudo em um único arquivo na pasta do projeto, sem precisar de um servidor separado."],
      ["Assíncrono", "Pedir algo que demora e continuar trabalhando enquanto não fica pronto."],
      ["Promessa (`Promise`)", "Comprovante de que um resultado vai chegar depois, como a senha do depósito."],
      ["`async` e `await`", "`async` marca uma função que espera promessas. `await` espera a promessa se cumprir antes de seguir para a próxima linha da função."],
      ["Injeção de SQL", "Ataque em que alguém envia um texto malicioso para enganar o banco. Os `?` nos comandos SQL protegem contra isso."]
    ]
  },
  "5": {
    resumo: [
      "Tudo que vem de fora pode vir errado. Conferir os dados antes de guardá-los é validar. Sem validação, a API responde 500 para um erro que foi do pedido e guarda dados sujos no banco.",
      "Middleware é o porteiro: uma função com `req`, `res` e `next`, que fica entre o pedido e a rota. O `next()` deixa passar, e responder barra o pedido. Sem um dos dois, o pedido trava. A ordem em que eles aparecem importa.",
      "O `validarLivro` confere título e autor e responde 400 com uma mensagem clara. Todos os erros seguem o mesmo formato. No fim do arquivo ficam o middleware de rota não encontrada (404) e o tratador de erros (500, com mensagem genérica; o detalhe vai só para o terminal).",
      "Separamos o código em camadas: rotas (pedido e resposta), middlewares (validação) e repositório (SQL). O `app.js` monta tudo e o `server.js` liga na porta. A API se comporta igual, mas o código fica mais fácil de ler e de testar."
    ],
    glossario: [
      ["Validação", "Conferir os dados que chegam antes de guardá-los."],
      ["Middleware", "Função que fica entre o pedido e a rota. É o porteiro: anota, confere ou barra."],
      ["`next()`", "Chamada que diz ao Express que o pedido pode passar para o próximo passo."],
      ["400", "Pedido inválido: usado quando os dados enviados estão errados."],
      ["Erro padronizado", "Todos os erros da API seguem o mesmo formato, um JSON com o campo `erro`."],
      ["Tratador de erros", "Middleware especial, com quatro parâmetros, que o Express chama quando algo dá errado de verdade. Responde 500 com mensagem genérica e registra o detalhe no terminal."],
      ["Rota não encontrada", "Middleware no fim do arquivo que responde 404 em JSON quando nenhuma rota atendeu o pedido."],
      ["Camada", "Parte do código com uma tarefa só: rotas, validação ou acesso ao banco."],
      ["Repositório", "Camada que guarda os comandos SQL. As rotas chamam o repositório sem saber como o banco funciona."],
      ["`Router`", "Mini-app do Express só com as rotas de um assunto, como `/livros`."],
      ["`app.js` e `server.js`", "O `app.js` monta o app e o `server.js` liga na porta. Separados, permitem testar sem ligar um servidor."]
    ]
  },
  "6": {
    resumo: [
      "Um teste automatizado é uma lista de conferência que o computador executa. Usamos o Jest, que executa e mostra o resultado, e o Supertest, que faz pedidos à API sem ligar o servidor. O comando `npm test` roda tudo, com um banco temporário.",
      "O teste do erro vale tanto quanto o do sucesso, porque quem usa a API vai errar. Cada teste cria o que precisa e não depende dos outros.",
      "A documentação descreve as rotas em um arquivo OpenAPI, e o Swagger UI monta com ele uma página interativa em `/docs`, onde também dá para testar. A linha do `/docs` vem antes do tratador de rota desconhecida.",
      "Usar a API com responsabilidade: dados fictícios nos exemplos, cuidado com dados pessoais (LGPD), configurações e segredos no `.env` fora do repositório, `.gitignore` com `node_modules`, `.env` e os arquivos `.db`, e um `.env.example` só com os nomes.",
      "A nossa API ainda não tem login. Antes de publicá-la na internet com dados reais, é preciso acrescentar autenticação e autorização."
    ],
    glossario: [
      ["Teste automatizado", "Programa que faz pedidos à API e confere se as respostas são as esperadas. É a lista de conferência do computador."],
      ["Jest", "Ferramenta que executa os testes e mostra quais passaram ou falharam."],
      ["Supertest", "Biblioteca que faz pedidos à API de dentro do teste, sem ligar o servidor."],
      ["`describe` e `test`", "O `describe` agrupa testes de um assunto. O `test` descreve e executa um teste."],
      ["`expect`", "Conferência de um teste: espera que um valor seja o esperado, como o status 200."],
      ["Banco em memória (`:memory:`)", "Banco temporário usado nos testes. Some quando o teste acaba, então não mexe nos livros reais."],
      ["OpenAPI", "Padrão de arquivo que descreve as rotas, os métodos e as respostas de uma API."],
      ["Swagger UI", "Ferramenta que lê o arquivo OpenAPI e monta uma página interativa, em `/docs`, onde também dá para testar as rotas."],
      ["LGPD", "Lei Geral de Proteção de Dados, a lei brasileira sobre dados pessoais."],
      ["`.env`", "Arquivo de configurações e segredos, fora do código. Nunca vai para o repositório público."],
      ["`.gitignore`", "Lista do que o Git deve ignorar, como `node_modules`, `.env` e os arquivos `.db`."],
      ["Autenticação", "Verificar quem está fazendo o pedido. A nossa API ainda não tem."],
      ["Autorização", "Verificar o que cada pessoa pode fazer."],
      ["Licença", "Diz o que outras pessoas podem fazer com o seu trabalho. Neste projeto: CC BY 4.0 para os textos e MIT para o código."]
    ]
  }
};
