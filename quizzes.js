/* API na Prática: banco de questões dos exercícios.
   Chave = número da aula. Cada questão tem:
   q = enunciado, o = 4 alternativas (A a D), c = posição da certa (0 a 3), e = explicação.
   Texto entre crases vira trecho de código na tela. */
window.QUIZZES = {
  "0.1": [
    { q: "Na analogia da cozinha, qual ferramenta faz o papel do fogão, que executa a receita?",
      o: ["O editor de código", "O Node.js", "O terminal", "O navegador"], c: 1,
      e: "O Node.js é o fogão: ele executa o programa que escrevemos no editor." },
    { q: "O que acontece quando você digita `node --version` no terminal?",
      o: ["O Node.js é instalado", "Um arquivo novo é criado", "O número da versão instalada aparece", "O editor de código é aberto"], c: 2,
      e: "O comando mostra a versão. Se aparecer um número, o Node.js está instalado." },
    { q: "Logo depois da instalação, o terminal diz que o comando não foi encontrado. O que costuma resolver?",
      o: ["Apagar a pasta do projeto", "Instalar outro editor", "Digitar o comando mais devagar", "Fechar o editor e abrir de novo"], c: 3,
      e: "O computador precisa reiniciar o programa para enxergar o que acabou de ser instalado." }
  ],
  "1.1": [
    { q: "Na biblioteca, quem faz o papel do servidor?",
      o: ["A atendente, que guarda os livros e responde aos pedidos", "A pessoa que pede o livro", "O livro", "A porta de entrada"], c: 0,
      e: "A atendente guarda os livros e responde aos pedidos: é o servidor." },
    { q: "Como se chama o pedido feito pelo cliente?",
      o: ["Resposta", "Rota", "Requisição", "Servidor"], c: 2,
      e: "O pedido do cliente se chama requisição. O que volta é a resposta." },
    { q: "Você abre o aplicativo de previsão do tempo no celular. O que é o cliente nessa conversa?",
      o: ["O servidor da empresa", "A temperatura", "O satélite", "O aplicativo no celular"], c: 3,
      e: "O aplicativo é o cliente, porque é ele que faz o pedido." }
  ],
  "1.2": [
    { q: "O que é o HTTP?",
      o: ["Um programa para editar código", "Um tipo de banco de dados", "Uma linguagem de programação", "O conjunto de regras da conversa entre cliente e servidor"], c: 3,
      e: "HTTP é a língua e as regras que cliente e servidor usam para conversar." },
    { q: "No pedido `GET /livros/1`, qual é o método?",
      o: ["/livros/1", "GET", "livros", "1"], c: 1,
      e: "O método é o verbo: o que o cliente quer fazer. GET quer dizer buscar." },
    { q: "Uma resposta HTTP tem duas partes principais. Quais são?",
      o: ["Método e caminho", "Código de status e conteúdo", "Cliente e servidor", "Título e autor"], c: 1,
      e: "A resposta tem o código de status (como foi) e o conteúdo (o que foi pedido)." }
  ],
  "1.3": [
    { q: "Para que serve o Express?",
      o: ["Guardar dados no disco", "Facilitar a criação de um servidor", "Escrever textos", "Abrir o navegador"], c: 1,
      e: "O Express é uma biblioteca pronta que facilita muito criar um servidor." },
    { q: "O que quer dizer `app.get('/status', ...)`?",
      o: ["Quando alguém fizer um pedido GET para /status, execute o que está dentro", "Apague o endereço /status", "Cadastre um livro novo", "Pare o servidor"], c: 0,
      e: "A rota diz: quando chegar um GET em /status, faça o que está dentro." },
    { q: "O que é preciso fazer depois de mudar o código do servidor?",
      o: ["Nada, a mudança vale sozinha", "Reinstalar o Node.js", "Parar o servidor e rodar de novo", "Apagar a pasta node_modules"], c: 2,
      e: "Para a mudança valer, é preciso parar o servidor (Ctrl C) e rodar de novo." }
  ],
  "2.1": [
    { q: "Na analogia da biblioteca, o que a rota representa?",
      o: ["O livro", "A placa que indica onde encontrar algo", "A atendente", "O fichário"], c: 1,
      e: "A rota é a placa da seção: o endereço onde uma informação mora." },
    { q: "Em `http://localhost:3000/livros`, qual parte é o caminho, ou seja, a rota?",
      o: ["http", "localhost", "3000", "/livros"], c: 3,
      e: "A URL tem protocolo, servidor e caminho. O caminho é a rota: /livros." },
    { q: "Você pede o endereço /livro (sem o s) e o servidor avisa que não consegue fazer o GET. O que isso indica?",
      o: ["Que o servidor não conhece essa rota", "Que o banco de dados quebrou", "Que não existe nenhum livro", "Que o navegador está desatualizado"], c: 0,
      e: "A mensagem significa que o servidor não conhece essa rota." }
  ],
  "2.2": [
    { q: "O que é o `:id` em `/livros/:id`?",
      o: ["Um erro de digitação", "Um espaço em branco que muda a cada pedido", "O nome do servidor", "Um método HTTP"], c: 1,
      e: "O :id é um espaço em branco, chamado parâmetro de rota. Ele muda a cada pedido." },
    { q: "Por que usamos `Number(req.params.id)`?",
      o: ["Porque o valor chega pelo endereço como texto, e precisamos de um número para comparar", "Para apagar o id", "Para criar um livro novo", "Para o servidor ficar mais rápido"], c: 0,
      e: "Tudo que chega pelo endereço vem como texto. Para comparar com o id do livro, vira número." },
    { q: "O que a API responde ao pedir `/livros/99`, se não existe livro com esse número?",
      o: ["A lista de todos os livros", "Uma página em branco com código 200", "O livro de número 1", "Código 404 e a mensagem Livro não encontrado"], c: 3,
      e: "Se o livro não existe, a API responde 404 com uma mensagem de erro." }
  ],
  "2.3": [
    { q: "Em `/livros?autor=machado`, o que vem depois do ponto de interrogação?",
      o: ["O código de status", "O método HTTP", "A query string, com o nome do filtro e o valor", "O corpo da requisição"], c: 2,
      e: "Depois do ponto de interrogação vem a query string, no formato nome=valor." },
    { q: "Os códigos de status que começam com 4, como o 404, indicam:",
      o: ["Que deu certo", "Erro no servidor", "Que o servidor está desligado", "Problema no pedido, como pedir algo que não existe"], c: 3,
      e: "Os códigos 4xx dizem que o problema está no pedido." },
    { q: "Você filtra por um autor que não existe e a API devolve uma lista vazia com código 200. Por quê?",
      o: ["Porque o servidor errou", "Porque a rota existe e o pedido deu certo: só não há livros desse autor", "Porque o filtro não funcionou", "Porque o 404 foi trocado por 200"], c: 1,
      e: "Lista vazia não é erro: a prateleira existe, só não tem livros desse autor." }
  ],
  "3.1": [
    { q: "Qual alternativa é um JSON válido?",
      o: ["`{ 'titulo': 'Dom Casmurro' }`", "`{ titulo: \"Dom Casmurro\" }`", "`{ \"titulo\": \"Dom Casmurro\", }`", "`{ \"titulo\": \"Dom Casmurro\" }`"], c: 3,
      e: "JSON usa aspas duplas nos nomes e nos textos e não aceita vírgula depois do último campo." },
    { q: "Como se escreve uma lista de fichas em JSON?",
      o: ["Entre colchetes, com as fichas separadas por vírgula", "Entre chaves, separadas por ponto e vírgula", "Entre aspas", "Entre parênteses"], c: 0,
      e: "Uma lista fica entre colchetes, com as fichas separadas por vírgula." },
    { q: "Em `{ \"id\": 1, \"disponivel\": true }`, por que o 1 e o true estão sem aspas?",
      o: ["Foi um erro de digitação", "Porque números e verdadeiro ou falso não vão entre aspas, só os textos", "Porque as aspas só servem para o nome do arquivo", "Porque o servidor remove as aspas"], c: 1,
      e: "Só textos vão entre aspas. Números e true ou false ficam sem aspas." }
  ],
  "3.2": [
    { q: "Para que serve o método POST?",
      o: ["Entregar dados ao servidor, como o cadastro de um livro", "Buscar a lista de livros", "Excluir um livro", "Mostrar o código de status"], c: 0,
      e: "O POST entrega dados ao servidor para ele guardar, como uma ficha de cadastro." },
    { q: "Onde ficam os dados do livro novo em um pedido POST?",
      o: ["No endereço, depois do ponto de interrogação", "No método", "No corpo da requisição, em JSON", "No código de status"], c: 2,
      e: "Os dados vão no corpo da requisição, escritos em JSON." },
    { q: "Qual código a API devolve quando um livro é cadastrado com sucesso?",
      o: ["200", "201", "204", "404"], c: 1,
      e: "201 quer dizer criado: é o 200 dos cadastros." }
  ],
  "3.3": [
    { q: "O PUT substitui a ficha inteira. O que isso exige de quem faz o pedido?",
      o: ["Enviar apenas o campo que mudou", "Enviar só o id", "Enviar todos os campos do livro", "Não enviar nada"], c: 2,
      e: "O PUT substitui a ficha inteira, então é preciso enviar todos os campos." },
    { q: "O que o código 204 quer dizer?",
      o: ["Deu certo, e não há conteúdo para devolver", "Livro não encontrado", "Livro criado", "Erro no servidor"], c: 0,
      e: "O 204 quer dizer que deu certo, mas não há nada para devolver." },
    { q: "O que a API responde ao pedir `DELETE /livros/99`, se esse livro não existe?",
      o: ["O livro 99 é criado", "Todos os livros são excluídos", "Devolve 204 do mesmo jeito", "Devolve 404"], c: 3,
      e: "Um livro que não existe resulta em 404." }
  ],
  "3.4": [
    { q: "O que significam as letras de CRUD?",
      o: ["Cliente, Rota, URL e Dados", "Criar, Ler, Atualizar e Excluir", "Código, Resposta, Usuário e Dados", "Copiar, Renomear, Usar e Deletar"], c: 1,
      e: "CRUD vem de Create, Read, Update e Delete: criar, ler, atualizar e excluir." },
    { q: "Qual método e qual rota fazem a operação Criar na nossa API?",
      o: ["`POST /livros`", "`GET /livros`", "`PUT /livros/:id`", "`DELETE /livros/:id`"], c: 0,
      e: "Criar é o POST na rota /livros." },
    { q: "Por que os livros voltavam ao início quando reiniciávamos o servidor?",
      o: ["Porque o POST não funcionava", "Porque o CRUD tinha um erro", "Porque a lista ficava na memória do programa, que se apaga quando o programa para", "Porque o navegador apagava os livros"], c: 2,
      e: "A lista vivia na memória do programa. Ao parar o programa, a memória se apaga." }
  ],
  "4.1": [
    { q: "Na analogia da biblioteca, o que é a memória do programa?",
      o: ["O fichário, que guarda para sempre", "A lousa, rápida de usar mas apagada quando o programa termina", "O depósito", "O livro"], c: 1,
      e: "A memória é a lousa: rápida, mas apagada quando o programa termina." },
    { q: "O que é persistência?",
      o: ["Rodar o servidor mais rápido", "Escrever o código mais curto", "Guardar dados em um lugar que sobrevive ao fim do programa", "Repetir o mesmo pedido várias vezes"], c: 2,
      e: "Persistir é continuar existindo: guardar dados em um lugar que sobrevive." },
    { q: "Por que usar um banco de dados em vez de um arquivo de texto?",
      o: ["Porque o banco é feito para guardar, organizar e buscar muitos dados com segurança", "Porque texto não pode ser guardado no disco", "Porque o banco só funciona na memória", "Porque arquivo de texto é proibido"], c: 0,
      e: "O banco foi feito para guardar, organizar e buscar dados com segurança." }
  ],
  "4.2": [
    { q: "Em uma tabela do banco, o que é cada linha?",
      o: ["Um campo", "Uma coluna", "O nome do banco", "Um registro, como um livro"], c: 3,
      e: "Cada linha é um registro, e cada coluna é um campo." },
    { q: "Para que serve a chave primária, como o id?",
      o: ["Para guardar o título", "Para identificar cada registro com um número único", "Para deixar o banco mais bonito", "Para apagar a tabela"], c: 1,
      e: "A chave primária identifica cada registro com um número que nunca se repete." },
    { q: "O que acontece com um comando `DELETE FROM livros;` sem o WHERE?",
      o: ["Nada acontece", "Só o primeiro registro é apagado", "Todos os registros da tabela são apagados", "O banco avisa que falta o id"], c: 2,
      e: "Sem o WHERE, o comando vale para todos os registros da tabela." }
  ],
  "4.3": [
    { q: "Na analogia do depósito, o que a atendente faz enquanto o livro não chega?",
      o: ["Fica parada olhando para a porta", "Fecha a biblioteca", "Atende outra pessoa", "Apaga a lousa"], c: 2,
      e: "Ela atende a próxima pessoa e entrega o livro quando ele chega. Isso é ser assíncrono." },
    { q: "O que o `await` faz dentro de uma função `async`?",
      o: ["Apaga a função", "Cria uma promessa nova", "Para o programa de vez", "Espera a promessa se cumprir antes de passar para a próxima linha da função"], c: 3,
      e: "O await espera a promessa se cumprir, mas só dentro da função async." },
    { q: "No exemplo do vídeo, as mensagens apareceram na ordem 1, 3, 2. Por quê?",
      o: ["A mensagem 3 foi escrita errada", "O await só espera dentro da função async, e o resto do programa continuou", "O Node.js embaralha as linhas", "A mensagem 2 não foi executada"], c: 1,
      e: "A função esperou, mas o resto do programa continuou e escreveu a mensagem 3 antes." }
  ],
  "4.4": [
    { q: "Qual é uma vantagem do SQLite para quem está aprendendo?",
      o: ["Exige um servidor separado", "Só funciona na memória", "Guarda tudo em um único arquivo na pasta do projeto", "Não permite ler dados"], c: 2,
      e: "O SQLite guarda tudo em um arquivo, sem precisar instalar um servidor de banco." },
    { q: "Para que servem os pontos de interrogação (`?`) nos comandos SQL do código?",
      o: ["Para o banco colocar os valores com segurança, evitando a injeção de SQL", "Para deixar o comando mais curto", "Para comentar o código", "Para o cliente escolher o método"], c: 0,
      e: "Quem coloca os valores nos lugares é o banco, o que protege contra injeção de SQL." },
    { q: "Por que reiniciamos o servidor no final do vídeo?",
      o: ["Para apagar os livros", "Para conferir que os livros continuam lá, ou seja, que os dados persistem", "Para trocar a porta", "Para instalar o SQLite"], c: 1,
      e: "Reiniciar prova que os dados foram para o disco e não se perdem." }
  ],
  "5.1": [
    { q: "Qual é a regra de ouro do back-end?",
      o: ["Confiar em tudo que o cliente envia", "Guardar tudo e conferir depois", "Tudo que vem de fora pode vir errado e deve ser conferido", "Só conferir os dados de quem usa Windows"], c: 2,
      e: "Tudo que vem do cliente pode vir errado, por engano ou de propósito. É preciso conferir." },
    { q: "Ao cadastrar um livro sem autor, a API respondeu 500. Qual código seria mais correto?",
      o: ["200", "400, pedido inválido", "201", "404"], c: 1,
      e: "O erro foi do pedido, e não do servidor. O código certo é 400." },
    { q: "Como se chama a conferência dos dados antes de guardá-los?",
      o: ["Validação", "Persistência", "Requisição", "Compilação"], c: 0,
      e: "A conferência dos dados se chama validação." }
  ],
  "5.2": [
    { q: "Na analogia da biblioteca, o middleware faz o papel de:",
      o: ["Fichário", "Livro", "Porteiro", "Cliente"], c: 2,
      e: "O middleware é o porteiro: fica entre o pedido e a rota." },
    { q: "O que o `next()` faz em um middleware?",
      o: ["Encerra o servidor", "Diz que o pedido pode passar para o próximo passo", "Apaga o pedido", "Cria uma rota"], c: 1,
      e: "O next diz ao Express que o pedido pode seguir adiante." },
    { q: "O que acontece se um middleware não chama `next()` e também não responde?",
      o: ["O pedido fica esperando para sempre", "O servidor responde 200", "A rota executa mesmo assim", "O banco é apagado"], c: 0,
      e: "O porteiro não deixou passar nem barrou, então o pedido fica parado." }
  ],
  "5.3": [
    { q: "Qual código a API devolve quando o livro enviado é inválido?",
      o: ["201", "404", "400", "500"], c: 2,
      e: "Dados inválidos são um problema do pedido: 400." },
    { q: "Por que o tratador de erros do final responde ao cliente com uma mensagem genérica no erro 500?",
      o: ["Para esconder o erro de todo mundo, inclusive do terminal", "Para não revelar ao cliente detalhes técnicos de como o sistema funciona por dentro", "Porque o Express não aceita mensagens longas", "Porque o cliente prefere assim"], c: 1,
      e: "Detalhes técnicos podem revelar como o sistema funciona. O erro real vai só para o terminal." },
    { q: "Onde deve ficar o middleware que responde 404 para rotas desconhecidas?",
      o: ["No começo do arquivo, antes de tudo", "Dentro de cada rota", "No banco de dados", "No fim do arquivo, depois de todas as rotas"], c: 3,
      e: "Ele só deve ser alcançado quando nenhuma rota atendeu o pedido." }
  ],
  "5.4": [
    { q: "Qual é a função do repositório?",
      o: ["Receber os pedidos do cliente", "Validar o título", "Cuidar dos comandos SQL e do acesso ao banco", "Ligar o servidor na porta"], c: 2,
      e: "O repositório é o único lugar que conhece o SQL." },
    { q: "Qual é a vantagem de separar o `app.js` do `server.js`?",
      o: ["As ferramentas de teste usam o app sem ligar um servidor de verdade", "O código fica mais curto", "O servidor usa menos memória", "O banco fica mais seguro"], c: 0,
      e: "O Supertest usa o app sem ligar um servidor de verdade, e isso só é possível com o app separado." },
    { q: "Depois de arrumar a casa, o que deve acontecer com o comportamento da API?",
      o: ["Mudar completamente", "Continuar igual, e só o código fica mais organizado", "Parar de usar banco", "Deixar de validar os dados"], c: 1,
      e: "Arrumar a casa não muda o que a API faz, só deixa o código mais fácil de ler e de testar." }
  ],
  "6.1": [
    { q: "Na analogia da biblioteca, o teste automatizado é como:",
      o: ["Uma lousa", "Uma lista de conferência que o computador executa", "Um cardápio", "Um porteiro"], c: 1,
      e: "Um teste automatizado é uma lista de conferência que o computador executa." },
    { q: "Para que serve o Supertest nos testes?",
      o: ["Para fazer pedidos à API de dentro do teste, sem ligar o servidor", "Para criar o banco de dados", "Para instalar o Node.js", "Para escrever o roteiro dos vídeos"], c: 0,
      e: "O Supertest faz os pedidos de dentro do teste, sem precisar ligar o servidor." },
    { q: "Por que os testes usam o banco `:memory:`?",
      o: ["Para o código ficar mais bonito", "Para guardar os livros de verdade", "Para usar um banco temporário e nunca mexer nos livros reais", "Para instalar o Jest"], c: 2,
      e: "O banco na memória é temporário e desaparece quando o teste acaba." }
  ],
  "6.2": [
    { q: "Por que testar também os casos de erro?",
      o: ["Porque só o erro importa", "Porque quem usa a API vai errar, e ela precisa responder direito", "Porque o Jest só aceita testes de erro", "Para os testes demorarem mais"], c: 1,
      e: "Quem usa a API vai errar, e precisamos garantir que ela responde direito." },
    { q: "Qual é uma regra de ouro para cada teste?",
      o: ["Depender do teste anterior", "Rodar sempre por último", "Criar o que precisa e não depender dos outros testes", "Usar sempre o mesmo livro"], c: 2,
      e: "Cada teste cria o que precisa. Assim a ordem não importa e uma falha não derruba os outros." },
    { q: "O teste de cadastro de um livro sem título deve esperar qual código?",
      o: ["400", "201", "204", "500"], c: 0,
      e: "Livro sem título é pedido inválido: 400." }
  ],
  "6.3": [
    { q: "O que é o OpenAPI?",
      o: ["Um padrão para descrever as rotas, os métodos e as respostas de uma API", "Um banco de dados", "Um editor de código", "Um tipo de vídeo"], c: 0,
      e: "O OpenAPI é o padrão de arquivo que descreve as rotas de uma API." },
    { q: "O que o Swagger UI faz com o arquivo `openapi.json`?",
      o: ["Apaga as rotas", "Cria o banco de dados", "Instala o Node.js", "Monta uma página interativa em que se pode ler e testar as rotas"], c: 3,
      e: "O Swagger UI lê o arquivo e monta uma página em que também dá para testar." },
    { q: "Por que a linha do `/docs` fica antes do tratador de rota desconhecida?",
      o: ["Para ficar mais bonita", "Senão o /docs seria tratado como uma rota que não existe", "Porque o Swagger só funciona no fim", "Para acelerar o servidor"], c: 1,
      e: "Se a linha vier depois, o pedido para /docs cairia na resposta de rota não encontrada." }
  ],
  "6.4": [
    { q: "Qual arquivo guarda configurações e segredos fora do código?",
      o: ["README", "openapi.json", ".env", "package.json"], c: 2,
      e: "O .env guarda as configurações e os segredos, fora do código." },
    { q: "Por que o `.env` e os arquivos `.db` entram no `.gitignore`?",
      o: ["Para o projeto ficar mais bonito", "Para o código rodar mais rápido", "Porque o Git não consegue ler esses arquivos", "Para não enviar segredos e dados reais para o repositório público"], c: 3,
      e: "O que é segredo ou dado real não deve ir para o repositório público." },
    { q: "O que ainda falta na API antes de publicá-la na internet com dados reais?",
      o: ["Nada, ela já está pronta", "Autenticação e autorização, para saber quem está pedindo e o que cada pessoa pode fazer", "Mais rotas de status", "Trocar o Node.js"], c: 1,
      e: "A API ainda não tem login, então qualquer pessoa com acesso poderia cadastrar e excluir livros." }
  ]
};
