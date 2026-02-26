# AV1 - API simples em Node + Express (Parte 1)

Projeto de avaliação (AV1) — API simples em Node.js usando Express e dados em memória.

Como executar:

1. Instale dependências:

```powershell
npm install
```

2. Rode o servidor:

```powershell
npm run dev
```

Endpoints:

- GET /tarefas — lista todas as tarefas (status 200)
- POST /tarefas — cria uma nova tarefa (campo obrigatório: titulo). Retorna 201 em sucesso ou 400 em validação.

Observações:
- O projeto usa ES Modules (package.json contém "type": "module").
- Dados são mantidos em memória no arquivo `src/dados.js`.
