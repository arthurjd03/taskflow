# TaskFlow

Aplicação full-stack de gerenciamento de tarefas desenvolvida com **Next.js** no frontend e **Node.js + Express + Prisma + PostgreSQL** no backend. Permite criar, listar, concluir, excluir e filtrar tarefas por ID ou texto em uma interface mobile-first com suporte a modo escuro.

## Funcionalidades

- **CRUD completo de tarefas** (criar, listar, marcar como concluída/pendente e excluir)
- **Filtro em tempo real** por ID exato (ex.: `3`) ou trecho do título
- **Contador de progresso** (tarefas concluídas em relação ao total)
- **Validação de dados** no backend com Zod (body, params e variáveis de ambiente)
- **Tratamento centralizado de erros** com classe `AppError` e middleware global
- **Interface mobile-first** responsiva com suporte a dark mode

## Stack utilizada

### Backend

- Node.js + TypeScript
- Express
- Prisma 7 (`@prisma/adapter-pg`)
- PostgreSQL 17 (Docker)
- Zod (validação de schemas e `.env`)
- CORS

### Frontend

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS v4

## Estrutura do projeto

```text
taskflow/
├── docker-compose.yml
├── backend/
│   ├── .env.example
│   ├── prisma/
│   └── src/
│       ├── app.ts
│       ├── server.ts
│       ├── config/
│       │   ├── env.ts
│       │   └── prisma.ts
│       ├── errors/
│       │   └── app.error.ts
│       ├── middlewares/
│       │   └── error.middleware.ts
│       └── modules/
│           └── tasks/
│               ├── task.controller.ts
│               ├── task.repository.ts
│               ├── task.routes.ts
│               ├── task.schema.ts
│               └── task.service.ts
└── frontend/
    ├── .env.example
    └── src/
        ├── app/
        │   ├── layout.tsx
        │   └── page.tsx
        └── services/
            └── tasks.service.ts
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) (LTS)
- [Docker](https://www.docker.com/) e Docker Compose

## Como rodar o projeto localmente

### 1. Subir o banco de dados (PostgreSQL)

Na pasta onde está o `docker-compose.yml`, crie um arquivo `.env` com as variáveis do Postgres:

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=sua_senha
POSTGRES_DB=taskflow
```

Em seguida, suba o container:

```bash
docker compose up -d
```

### 2. Configurar e rodar o Backend

```bash
cd backend
npm install
```

Crie o arquivo `.env` com base no `.env.example`:

```env
DATABASE_URL="postgresql://postgres:sua_senha@localhost:5432/taskflow?schema=public"
PORT=3000
FRONTEND_URL="http://localhost:3001"
```

Execute as migrations do Prisma e inicie o servidor:

```bash
npx prisma migrate dev
npm run dev
```

A API estará disponível em http://localhost:3000.

### 3. Configurar e rodar o Frontend

Em outro terminal:

```bash
cd frontend
npm install
```

Crie o arquivo `.env.local` com base no `.env.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Inicie o Next.js (porta 3001):

```bash
npm run dev
```

Acesse a aplicação em http://localhost:3001.

## Rotas da API

| Método | Rota         | Descrição                                                                        |
| ------ | ------------ | -------------------------------------------------------------------------------- |
| GET    | `/tasks`     | Lista todas as tarefas (ordenadas por `createdAt` desc)                          |
| GET    | `/tasks/:id` | Busca uma tarefa específica por ID                                               |
| POST   | `/tasks`     | Cria uma nova tarefa (`{ "title": "string" }`)                                   |
| PATCH  | `/tasks/:id` | Atualiza título e/ou status (`{ "title"?: "string", "completed"?: boolean }`)    |
| DELETE | `/tasks/:id` | Remove uma tarefa (retorna `204 No Content`)                                     |

## Variáveis de ambiente

### Backend (`backend/.env`)

| Variável       | Obrigatória                          | Descrição                        |
| -------------- | ------------------------------------ | -------------------------------- |
| `DATABASE_URL` | Sim                                  | String de conexão do PostgreSQL  |
| `PORT`         | Não (padrão `3000`)                  | Porta do servidor Express        |
| `FRONTEND_URL` | Não (padrão `http://localhost:3001`) | Origem permitida pelo CORS       |

### Frontend (`frontend/.env.local`)

| Variável              | Obrigatória | Descrição                  |
| --------------------- | ----------- | -------------------------- |
| `NEXT_PUBLIC_API_URL` | Sim         | URL base da API do backend |