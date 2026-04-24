Task Manager App
Descrição

O Task Manager App é uma aplicação Full Stack simples para gerenciamento de tarefas. O projeto permite criar, listar, atualizar, concluir e remover tarefas através de uma API RESTful integrada a um frontend web.

O objetivo do projeto é demonstrar conhecimentos práticos em desenvolvimento Full Stack, incluindo integração entre frontend e backend, manipulação de dados, estruturação de APIs e boas práticas de programação.

Funcionalidades
Criar tarefas
Listar tarefas
Atualizar título de tarefas
Marcar tarefas como concluídas
Remover tarefas
Interface web simples e funcional
Atualização dinâmica da lista
Validação básica de dados
Tecnologias Utilizadas
Backend
Node.js
Express
CORS
Frontend
HTML
CSS
JavaScript (Vanilla)
Estrutura do Projeto
task-manager-app/
│
├── backend/
│   ├── server.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│
└── README.md
Como Executar o Projeto
Pré-requisitos
Node.js instalado
1. Clonar o repositório
git clone https://github.com/seu-usuario/task-manager-app.git
cd task-manager-app
2. Instalar dependências
cd backend
npm install
3. Executar o servidor
node server.js

O servidor estará disponível em:

http://localhost:3002
4. Executar o frontend

Abra o arquivo abaixo diretamente no navegador:

frontend/index.html
Endpoints da API
Listar tarefas
GET /tasks
Buscar tarefa por ID
GET /tasks/:id
Criar tarefa
POST /tasks

Body:

{
  "titulo": "Nova tarefa"
}
Atualizar tarefa
PUT /tasks/:id

Body:

{
  "titulo": "Novo título"
}
Alternar status (concluído)
PATCH /tasks/:id/toggle
Remover tarefa
DELETE /tasks/:id
Remover todas as tarefas
DELETE /tasks
Estrutura de Dados

Exemplo de tarefa:

{
  "id": 1700000000000,
  "titulo": "Estudar JavaScript",
  "concluido": false,
  "createdAt": "2025-01-01T00:00:00.000Z"
}
Boas Práticas Aplicadas
Uso de métodos HTTP corretos (GET, POST, PUT, PATCH, DELETE)
Separação entre frontend e backend
Validação de dados no backend
Atualização dinâmica da interface
Estrutura organizada do projeto
Código legível e modular
Melhorias Futuras
Integração com banco de dados (MySQL ou MongoDB)
Autenticação de usuários (JWT)
Edição de tarefas no frontend
Filtros (pendentes, concluídas)
Interface responsiva
Deploy da aplicação
Objetivo do Projeto

Este projeto foi desenvolvido com foco em prática de desenvolvimento Full Stack e construção de portfólio, demonstrando habilidades em:

Desenvolvimento de APIs RESTful
Manipulação de dados
Integração frontend e backend
Estruturação de projetos
Boas práticas de desenvolvimento
Autor

Tiago Figueira do Nascimento

Desenvolvedor Full Stack com experiência em aplicações web, mobile e APIs RESTful. Atualmente cursando Engenharia de Software.

GitHub:
https://github.com/Figueiira
