# Quick Start - Periodiza Run

Guia rápido para começar a desenvolver.

## Instalação Rápida

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.local.example .env.local
# Edite .env.local com suas credenciais do Supabase

# 3. Executar o projeto
npm run dev
```

Acesse: http://localhost:3000

---

## Setup do Supabase (Primeira vez)

### 1. Criar Projeto
- Acesse https://supabase.com
- Crie um novo projeto
- Aguarde a criação

### 2. Executar Schema SQL
- Vá em **SQL Editor**
- Copie o conteúdo de `/database/schema.sql`
- Execute no SQL Editor

### 3. Obter Credenciais
- Vá em **Settings** > **API**
- Copie:
  - **Project URL**
  - **anon key**
- Cole no arquivo `.env.local`

---

## Adicionar Ícones PWA

Crie e adicione na pasta `/public`:
- `icon-192x192.png`
- `icon-512x512.png`
- `favicon.ico`

Sugestão: Use https://realfavicongenerator.net/

---

## Estrutura de Rotas

| Rota       | Descrição              | Componente          |
|------------|------------------------|---------------------|
| `/`        | Login                  | LoginScreen         |
| `/student` | Dashboard do Aluno     | StudentApp          |
| `/coach`   | Dashboard do Treinador | CoachDashboard      |

---

## Dados Mock

Atualmente o projeto usa dados mockados. Para integrar com Supabase:

1. **Descomentar as chamadas** aos métodos em `lib/supabase.ts`
2. **Implementar autenticação** com Supabase Auth
3. **Remover os MOCK_DATA** dos componentes

Exemplo em `StudentApp.tsx`:
```typescript
// REMOVER
const MOCK_WORKOUT = { ... }

// ATIVAR
useEffect(() => {
  const fetchWorkout = async () => {
    const workout = await getTodayWorkout(userId)
    setTodayWorkout(workout)
  }
  fetchWorkout()
}, [])
```

---

## Comandos Úteis

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Executar build
npm start

# Lint
npm run lint
```

---

## Criar Primeiro Usuário Admin

Após criar um usuário no Supabase Dashboard:

```sql
-- Execute no SQL Editor do Supabase
update public.profiles
set role = 'admin'
where email = 'seu-email@email.com';
```

---

## Deploy na Vercel

```bash
# 1. Instalar Vercel CLI (opcional)
npm i -g vercel

# 2. Fazer deploy
vercel

# OU conectar via GitHub no dashboard da Vercel
```

Não esqueça de adicionar as variáveis de ambiente na Vercel!

---

## Troubleshooting

### Erro: "supabaseUrl is required"
- Verifique se o `.env.local` existe e está preenchido
- Reinicie o servidor de desenvolvimento

### Tabelas não aparecem no Supabase
- Verifique se executou o schema.sql
- Confira se há erros no SQL Editor
- Recarregue a página do dashboard

### PWA não instala no mobile
- Verifique se os ícones estão na pasta `/public`
- Teste em HTTPS (localhost funciona)
- Limpe o cache do navegador

---

**Desenvolvido com Next.js 14 + Supabase + Tailwind CSS**
