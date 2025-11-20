# Periodiza Run - Sistema de Gestão de Treino de Corrida

## Visão Geral

**Periodiza Run** é um aplicativo PWA (Progressive Web App) para gestão de treinamento de corrida, desenvolvido especificamente para um modelo **Single Tenant** onde um treinador gerencia até 150 alunos.

### Objetivo

Substituir planilhas de Excel por um app moderno onde:
- O aluno recebe o treino do dia
- Marca como concluído após executar
- Fornece feedback (RPE - Escala de Esforço)
- O treinador prescreve treinos individuais ou em massa

---

## Stack Tecnológica

- **Frontend:** Next.js 14 (App Router) + TypeScript
- **Estilização:** Tailwind CSS
- **Ícones:** Lucide React
- **Backend/Auth/Database:** Supabase (Plano Free)
- **Deploy:** Vercel

---

## Instalação e Configuração

### 1. Pré-requisitos

- Node.js 18+ instalado
- Conta no Supabase (https://supabase.com)
- Conta na Vercel (https://vercel.com) - opcional para deploy

### 2. Instalação das Dependências

```bash
cd periodiza-run
npm install
```

### 3. Configuração do Supabase

#### 3.1. Criar Projeto no Supabase

1. Acesse https://supabase.com/dashboard
2. Clique em "New Project"
3. Preencha os dados e crie o projeto
4. Aguarde a criação (leva alguns minutos)

#### 3.2. Executar o Schema SQL

1. No dashboard do Supabase, vá em **SQL Editor**
2. Clique em "New Query"
3. Copie todo o conteúdo do arquivo `/database/schema.sql`
4. Cole no editor e clique em "Run"
5. Verifique se todas as tabelas foram criadas sem erros

#### 3.3. Obter as Credenciais da API

1. No dashboard do Supabase, vá em **Settings** > **API**
2. Copie:
   - **Project URL**
   - **anon/public key**

#### 3.4. Configurar Variáveis de Ambiente

1. Copie o arquivo de exemplo:
   ```bash
   cp .env.local.example .env.local
   ```

2. Edite o arquivo `.env.local` e adicione suas credenciais:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-aqui
   ```

### 4. Configurar Ícones PWA

Para o PWA funcionar corretamente, você precisa adicionar ícones na pasta `/public`:

- `icon-192x192.png` (192x192 pixels)
- `icon-512x512.png` (512x512 pixels)
- `favicon.ico` (32x32 pixels)

Consulte `/public/ICONS_README.md` para instruções detalhadas sobre como criar os ícones.

---

## Desenvolvimento

### Executar o Servidor de Desenvolvimento

```bash
npm run dev
```

Acesse http://localhost:3000

### Build de Produção

```bash
npm run build
npm start
```

---

## Estrutura do Projeto

```
periodiza-run/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página de login
│   ├── student/
│   │   └── page.tsx        # Dashboard do aluno
│   ├── coach/
│   │   └── page.tsx        # Dashboard do treinador
│   └── globals.css         # Estilos globais
├── components/
│   ├── LoginScreen.tsx     # Tela de login
│   ├── StudentApp.tsx      # Interface do aluno
│   └── CoachDashboard.tsx  # Interface do treinador
├── lib/
│   └── supabase.ts         # Cliente Supabase + funções auxiliares
├── database/
│   └── schema.sql          # Schema do banco de dados
├── public/
│   ├── manifest.json       # Configuração PWA
│   └── ICONS_README.md     # Instruções para ícones
├── .env.local.example      # Exemplo de variáveis de ambiente
├── package.json
├── tailwind.config.ts
└── README.md
```

---

## Funcionalidades Implementadas

### Versão Atual (MVP)

#### Para Alunos:
- Ver treino do dia
- Marcar treino como concluído
- Fornecer feedback RPE (1-10)
- Interface mobile-first responsiva

#### Para Treinadores:
- Ver lista de todos os alunos
- Seleção em massa de alunos
- Interface preparada para prescrição de treinos

### Próximas Implementações (TODO)

- [ ] Autenticação real com Supabase Auth
- [ ] CRUD completo de alunos (criar, editar, deletar)
- [ ] Modal de prescrição de treinos (individual e em massa)
- [ ] Calendário de treinos
- [ ] Histórico de treinos realizados
- [ ] Dashboard com estatísticas
- [ ] Notificações push
- [ ] Exportação de relatórios
- [ ] Cálculos automáticos de pace baseado em VDOT
- [ ] Zonas de treinamento personalizadas

---

## Banco de Dados

### Estrutura de Tabelas

#### `profiles`
Armazena informações dos usuários (alunos e treinador)

| Campo      | Tipo   | Descrição                          |
|------------|--------|------------------------------------|
| id         | uuid   | ID do usuário (FK auth.users)     |
| email      | text   | Email do usuário                   |
| full_name  | text   | Nome completo                      |
| role       | text   | 'admin' ou 'student'               |
| level      | text   | Nível do atleta                    |
| vdot       | numeric| VDOT para cálculo de pace          |
| max_hr     | int    | Frequência cardíaca máxima         |

#### `workouts`
Armazena os treinos prescritos e feedbacks

| Campo           | Tipo      | Descrição                          |
|-----------------|-----------|------------------------------------|
| id              | uuid      | ID único do treino                 |
| student_id      | uuid      | FK para profiles                   |
| coach_id        | uuid      | FK para profiles (treinador)       |
| scheduled_date  | date      | Data do treino                     |
| title           | text      | Título do treino                   |
| description     | text      | Descrição detalhada                |
| target_zone     | text      | Zona alvo (ex: "Z2 130-145bpm")    |
| is_completed    | boolean   | Se foi concluído                   |
| rpe             | int       | Percepção de esforço (1-10)        |
| student_feedback| text      | Feedback adicional do aluno        |
| completed_at    | timestamp | Quando foi concluído               |

### Segurança (RLS)

O projeto utiliza **Row Level Security (RLS)** do Supabase para garantir que:
- Alunos só vejam seus próprios dados
- Treinadores vejam todos os dados
- Não há possibilidade de acesso não autorizado

---

## Deploy na Vercel

### 1. Conectar ao GitHub

1. Faça push do código para um repositório GitHub
2. Acesse https://vercel.com
3. Clique em "Import Project"
4. Selecione seu repositório

### 2. Configurar Variáveis de Ambiente

Na Vercel, adicione as mesmas variáveis do `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-aqui
```

### 3. Deploy

- A Vercel fará o deploy automaticamente
- Cada push na branch principal dispara um novo deploy

---

## Regras de Segurança e Boas Práticas

### Segurança

1. **Sem cadastro público:** Não há rota de signup. Apenas o admin cria usuários via Supabase Dashboard.
2. **RLS sempre ativo:** Todas as tabelas usam Row Level Security.
3. **Credenciais seguras:** Nunca commite o arquivo `.env.local` no Git.

### Autenticação de Usuários (Para Implementar)

Para adicionar um novo aluno:
1. Acesse o Supabase Dashboard
2. Vá em **Authentication** > **Users**
3. Clique em "Invite User"
4. Envie o email de convite
5. O aluno criará a senha no primeiro acesso

Para tornar um usuário admin:
```sql
update public.profiles
set role = 'admin'
where email = 'email-do-treinador@email.com';
```

---

## Desenvolvimento - Próximos Passos

### Prioridade Alta

1. **Implementar Autenticação Real**
   - Integrar Supabase Auth
   - Criar contexto de autenticação
   - Proteger rotas
   - Implementar logout

2. **CRUD de Treinos**
   - Modal de prescrição
   - Edição de treinos
   - Exclusão de treinos

3. **CRUD de Alunos**
   - Criar novo aluno via interface
   - Editar perfil do aluno
   - Deletar aluno

### Prioridade Média

4. **Calendário**
   - Visualização mensal
   - Navegação entre datas

5. **Histórico**
   - Lista de treinos anteriores
   - Filtros por data/status

### Prioridade Baixa

6. **Estatísticas**
   - Gráficos de progresso
   - Taxa de conclusão

---

## Suporte e Contato

Para dúvidas ou sugestões sobre o desenvolvimento deste projeto, consulte a documentação oficial:

- **Next.js:** https://nextjs.org/docs
- **Supabase:** https://supabase.com/docs
- **Tailwind CSS:** https://tailwindcss.com/docs

---

## Licença

Este é um projeto interno de uso exclusivo.

---

**Desenvolvido para gestão profissional de treinamento de corrida.**
