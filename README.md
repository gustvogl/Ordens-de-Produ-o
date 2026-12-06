# Sprint 3 — Atualização de Status das Ordens de Produção

Entrega da funcionalidade do Industrial Control Tower.

## Objetivo
Permitir que a equipe atualize o status de uma ordem/tarefa de produção, registre evidência Git, responsável e horas reais gastas.

## Tecnologias
- Frontend: React + Vite
- Backend: Node.js + Express
- Banco: PostgreSQL
- Validação: validações no frontend e backend

## Requisitos
- Node.js 18+
- PostgreSQL 14+

## Como executar

### 1. Banco de dados
Crie um banco PostgreSQL e execute `database/schema.sql`.

### 2. Backend
```bash
cd backend
cp .env.example .env
# ajuste DATABASE_URL no arquivo .env
npm install
npm run dev
```
A API ficará disponível em `http://localhost:3001`.

### 3. Frontend
Em outro terminal:
```bash
cd frontend
npm install
npm run dev
```
Abra o endereço mostrado pelo Vite (normalmente `http://localhost:5173`).

## Funcionalidade
1. Selecione uma ordem no quadro.
2. Clique em **Atualizar**.
3. Escolha o status, informe a evidência Git (opcional), responsável e horas reais.
4. Clique em **Atualizar tarefa**.
5. O sistema salva no PostgreSQL e atualiza o quadro.

## API
- `GET /api/orders` — lista ordens de produção.
- `PATCH /api/orders/:id/status` — atualiza status, evidência Git, responsável e horas reais.
- `GET /api/health` — verifica a API.

## Observações
- Os registros iniciais são exemplos fictícios para demonstração.
- A lista de responsáveis é demonstrativa e pode ser substituída pelos usuários cadastrados no módulo de autenticação.
- O documento do projeto não define os nomes finais dos status Kanban; esta entrega usa A Fazer, Em andamento, Em revisão e Concluído como fluxo demonstrativo.
