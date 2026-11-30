# 📚 API na Prática

> Recurso Educacional Aberto (REA) de Programação Web Back-End para iniciantes.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 📖 Sobre o projeto

O **API na Prática** é um projeto de extensão desenvolvido no contexto da Certificadora de Competência Comum do curso de Tecnologia em Análise e Desenvolvimento de Sistemas da UTFPR – Campus Cornélio Procópio.

A proposta consiste em ensinar fundamentos de Programação Web Back-End de maneira acessível, utilizando a construção incremental de uma API REST de biblioteca comunitária como exemplo prático.

O material educacional é organizado em módulos com conteúdos textuais, videoaulas, exemplos de código e exercícios, voltados a jovens e adultos a partir de 15 anos, sem formação técnica superior.

## 🎯 Objetivos

- Democratizar o acesso ao conhecimento de programação Back-End.
- Explicar cliente, servidor, HTTP, rotas e métodos de requisição.
- Ensinar a implementação de operações CRUD e persistência de dados.
- Apresentar validação, tratamento de erros, documentação e testes.
- Aproximar a comunidade externa do desenvolvimento de software.

## 🧩 Módulos de aprendizagem

| Módulo | Tema | Conteúdo |
| --- | --- | --- |
| 01 | Como a Web conversa | Cliente, servidor, HTTP e primeira rota. |
| 02 | Rotas como endereços | URLs, parâmetros, consultas e códigos HTTP. |
| 03 | Cadastro de livros | JSON e operações CRUD em memória. |
| 04 | Dados que permanecem | Persistência de dados com SQLite. |
| 05 | Entradas seguras | Middleware, validação e tratamento de erros. |
| 06 | Qualidade e publicação | Testes automatizados e documentação da API. |

## 🚀 Funcionalidades da API

O escopo da API contempla consulta, cadastro, atualização e exclusão de livros, persistência em SQLite, validação de entradas e tratamento de erros.

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | `/status` | Verificar o funcionamento da API. |
| GET | `/livros` | Listar os livros. |
| GET | `/livros/:id` | Consultar um livro pelo ID. |
| POST | `/livros` | Cadastrar um livro. |
| PUT | `/livros/:id` | Atualizar um livro. |
| DELETE | `/livros/:id` | Excluir um livro. |

## 💻 Tecnologias previstas

- **Back-End:** Node.js (LTS) e Express.
- **Banco de dados:** SQLite.
- **Front-End:** HTML, CSS e JavaScript.
- **Testes:** Vitest ou Jest com Supertest.
- **Documentação:** OpenAPI e Swagger UI.
- **Versionamento e gestão:** Git, GitHub e GitHub Projects.
- **Publicação do material:** GitHub Pages.

## 📂 Estrutura prevista do repositório

```text
.
├── api/                  # Código-fonte, banco e testes da API
├── site/                 # Site e materiais educacionais
├── docs/                 # Planejamento, atas e evidências
├── videos/
│   ├── roteiros/         # Roteiros das videoaulas
│   └── legendas/         # Legendas e transcrições
├── .github/              # Workflows e templates
├── LICENSE-CODE          # Licença do código
├── LICENSE-CONTENT       # Licença dos materiais
└── README.md
```

## ⚙️ Como executar localmente

### Pré-requisitos

- Node.js (versão LTS) e npm.
- Git.
- Navegador ou cliente de requisições HTTP.

Após clonar este repositório, acesse a pasta da API e instale as dependências:

```bash
cd api
npm install
```

Confira os scripts disponíveis no `package.json`:

```bash
npm run
```

Caso o projeto disponibilize os scripts `start` e `test`, execute:

```bash
npm start
```

Em outro terminal, para rodar os testes:

```bash
npm test
```

Utilize o endereço e a porta informados pelo servidor para testar a rota `GET /status` e as demais rotas.

> As instruções de execução devem ser conferidas com a estrutura e os scripts da versão final do código. O GitHub Pages hospeda o material estático, não o servidor Node.js.

## 🌐 Acesso ao material

- **Site educacional:** endereço do GitHub Pages a inserir.
- **Gestão do projeto:** endereço do GitHub Projects a inserir.

## 🤝 Metodologia e extensão

O projeto adota Scrum com Kanban, sprints quinzenais, Issues e pull requests para acompanhar as atividades. A carga horária planejada é de 120 horas de participação por integrante.

A ação extensionista prevê uma oficina prática com a comunidade externa, exercícios guiados e coleta voluntária de feedback para avaliação da aprendizagem, clareza e acessibilidade do material.

O conteúdo prevê legendas em português, transcrições, navegação por teclado e exemplos de código em texto selecionável.

## 👥 Equipe

| Integrante | Papel principal |
| --- | --- |
| Giovane Soldera | Product Owner e líder de arquitetura |
| Gustavo Taborda | Scrum Master e líder de qualidade |
| Carlos Eduardo | Líder de conteúdo e didática |
| Guilherme Guimarães | Líder do site e acessibilidade |
| Felipe Yamada | Líder audiovisual e de aplicação |

Todos os integrantes participam das atividades de desenvolvimento, produção de conteúdo, testes e aplicação extensionista.

## 📄 Licenças previstas

- Código-fonte: [MIT](https://opensource.org/license/mit).
- Material educacional: [Creative Commons CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br).

## 🏫 Contexto acadêmico

**Instituição:** Universidade Tecnológica Federal do Paraná (UTFPR) – Campus Cornélio Procópio  
**Curso:** Tecnologia em Análise e Desenvolvimento de Sistemas  
**Disciplina base:** Programação Web Back-End  
**Projeto:** Certificadora de Competência Comum – 2026

---

Desenvolvido com o propósito de tornar o aprendizado de programação mais acessível à comunidade.
