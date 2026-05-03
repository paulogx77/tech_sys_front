# assistencia-frontend

Interface web do Sistema de Assistência Técnica.

**Stack:** React 18 · TypeScript · Vite · Tailwind CSS · Shadcn/ui · TanStack Query · React Hook Form · Zod

---

## Pré-requisitos

- Node.js 20+
- Backend rodando em `http://localhost:8080`

---

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em desenvolvimento
npm run dev
```

Acesse: **http://localhost:5173**

Login padrão: `admin@assistencia.com` / `admin123`

---

## Estrutura

```
src/
├── components/
│   ├── layout/         → Layout, Sidebar, Header
│   └── ui/             → Componentes Shadcn (Button, Input, Card...)
├── contexts/           → AuthContext (estado global de autenticação)
├── hooks/              → useClientes, useOrdens (TanStack Query)
├── lib/                → utils (cn helper)
├── pages/              → LoginPage, Dashboard, e páginas por módulo
├── services/           → api.ts (Axios), auth.service, cliente.service...
├── types/              → Tipos TypeScript espelhando o backend
└── utils/              → statusOS (labels, cores, transições)
```

---

## Proxy

O Vite está configurado para redirecionar `/api/*` → `http://localhost:8080`.
Ou seja, você **não precisa configurar CORS** durante o desenvolvimento — tudo passa pelo proxy automaticamente.

---

## Módulos implementados

- [x] Autenticação (Login + JWT + rotas protegidas)
- [x] Layout base (Sidebar + Header responsivo)
- [x] Dashboard (estrutura, cards de métricas)
- [ ] Clientes — listagem e cadastro
- [ ] Ordens de Serviço
- [ ] Estoque
- [ ] Financeiro
- [ ] Relatórios
