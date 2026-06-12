# Tasks API — Backend

API REST para gerenciamento de tarefas, desenvolvida com Node.js e Express.

## O que é

Uma API simples que armazena tarefas em memória (array JavaScript), sem necessidade de banco de dados. Segue a separação em **model** (dados), **controller** (lógica) e **routes** (mapeamento das rotas).

> **Atenção:** por usar array em memória, todos os dados são perdidos quando o servidor reinicia. Suficiente para fins acadêmicos.

## Rotas disponíveis

| Método | Rota          | Descrição                  |
|--------|---------------|----------------------------|
| GET    | /tasks        | Lista todas as tarefas     |
| GET    | /tasks/:id    | Busca uma tarefa pelo ID   |
| POST   | /tasks        | Cria uma tarefa nova       |
| PUT    | /tasks/:id    | Edita uma tarefa existente |
| DELETE | /tasks/:id    | Exclui uma tarefa          |

### Corpo esperado no POST/PUT

```json
{
  "title": "Estudar Node.js",
  "description": "Revisar middlewares do Express",
  "done": false
}
```

## Instalação

```bash
npm install
```

## Execução

```bash
# Desenvolvimento (com hot reload)
npm run dev

# Produção
npm start
```

O servidor sobe na porta `3000` por padrão.