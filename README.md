# Recuperacao Final

Aplicacao FullStack simples para cadastro e listagem de tarefas.

## Tecnologias

- React
- Node.js
- Express
- SQLite

## Como rodar

Instale as dependencias:

```bash
npm install
npm run install:all
```

Inicie o front-end e o back-end:

```bash
npm run dev
```

Enderecos:

- Front-end: http://localhost:5173
- Back-end: http://localhost:3001

## Rotas da API

- `GET /api/tarefas`: lista as tarefas cadastradas
- `POST /api/tarefas`: cadastra uma tarefa

Exemplo de corpo para cadastro:

```json
{
  "nome": "Estudar React"
}
```
