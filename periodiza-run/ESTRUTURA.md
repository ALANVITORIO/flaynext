# Estrutura do Projeto Periodiza Run

## Visão Geral da Arquitetura

```
periodiza-run/
├── app/                    # Next.js App Router (rotas e páginas)
├── components/             # Componentes React reutilizáveis
├── lib/                    # Utilitários e configurações
├── types/                  # TypeScript types e interfaces
├── database/               # Scripts SQL e documentação do banco
├── public/                 # Arquivos estáticos (ícones, manifest)
└── [configs]               # Arquivos de configuração
```

---

## Detalhamento das Pastas

### `/app` - Rotas da Aplicação

Estrutura baseada no **App Router** do Next.js 14.

```
app/
├── layout.tsx              # Layout root (comum a todas as páginas)
├── page.tsx                # Rota: / (Login)
├── globals.css             # Estilos globais + Tailwind
│
├── student/
│   └── page.tsx            # Rota: /student (Dashboard do Aluno)
│
└── coach/
    └── page.tsx            # Rota: /coach (Dashboard do Treinador)
```

**Convenções:**
- `layout.tsx`: Define o layout comum (header, metadata, fonts)
- `page.tsx`: Cada arquivo representa uma rota acessível

**Próximas rotas sugeridas:**
- `/student/history` - Histórico de treinos
- `/student/profile` - Perfil do aluno
- `/coach/calendar` - Calendário de treinos

---

### `/components` - Componentes React

Componentes reutilizáveis isolados da lógica de roteamento.

```
components/
├── LoginScreen.tsx         # Tela de login (admin/student)
├── StudentApp.tsx          # Interface completa do aluno
└── CoachDashboard.tsx      # Interface completa do treinador
```

**Boas práticas:**
- Um componente por arquivo
- Nome em PascalCase
- Props tipadas com TypeScript
- Componentes "burros" sempre que possível (recebem dados via props)

**Componentes futuros sugeridos:**
- `WorkoutCard.tsx` - Card de treino reutilizável
- `WorkoutModal.tsx` - Modal de criação/edição
- `Calendar.tsx` - Calendário de treinos
- `StudentModal.tsx` - Modal de aluno
- `Sidebar.tsx` - Navegação lateral
- `Header.tsx` - Cabeçalho

---

### `/lib` - Bibliotecas e Utilitários

Funções auxiliares, configurações de serviços externos.

```
lib/
└── supabase.ts             # Cliente Supabase + funções de query
```

**Conteúdo de `supabase.ts`:**
- Configuração do cliente Supabase
- Tipos TypeScript do banco
- Funções auxiliares (getTodayWorkout, getStudents, etc.)
- Centralização das chamadas à API

**Futuras adições:**
- `auth.ts` - Funções de autenticação
- `utils.ts` - Funções genéricas (formatDate, calcPace, etc.)
- `vdot.ts` - Cálculos de VDOT e paces

---

### `/types` - Tipos TypeScript

Definições de tipos compartilhados em todo o projeto.

```
types/
└── index.ts                # Tipos principais (Profile, Workout, etc.)
```

**Por que separar types?**
- Evita imports circulares
- Facilita reutilização
- Documenta a estrutura de dados

---

### `/database` - Scripts e Documentação do Banco

```
database/
├── schema.sql              # Schema completo do banco (criar tabelas, RLS, triggers)
└── QUERIES_UTEIS.md        # Queries SQL prontas para uso
```

**Uso:**
- `schema.sql`: Execute no SQL Editor do Supabase (apenas 1 vez)
- `QUERIES_UTEIS.md`: Referência rápida para consultas comuns

**Futuras adições:**
- `migrations/` - Pasta com migrações versionadas
- `seeds.sql` - Dados de exemplo para desenvolvimento

---

### `/public` - Arquivos Estáticos

```
public/
├── manifest.json           # Configuração PWA
├── ICONS_README.md         # Instruções para criar ícones
├── icon-192x192.png        # [A CRIAR] Ícone PWA pequeno
├── icon-512x512.png        # [A CRIAR] Ícone PWA grande
└── favicon.ico             # [A CRIAR] Favicon
```

**Importante:**
- Arquivos em `/public` são servidos na raiz (`/icon-192x192.png`)
- Use para assets estáticos (ícones, imagens, fonts)

---

## Arquivos de Configuração (Root)

```
.
├── package.json            # Dependências e scripts npm
├── tsconfig.json           # Configuração TypeScript
├── tailwind.config.ts      # Configuração Tailwind CSS
├── postcss.config.js       # Configuração PostCSS (Tailwind)
├── next.config.js          # Configuração Next.js
├── .eslintrc.json          # Configuração ESLint
├── .env.local.example      # Exemplo de variáveis de ambiente
├── .gitignore              # Arquivos ignorados pelo Git
│
├── README.md               # Documentação completa
├── QUICK_START.md          # Guia rápido de início
├── TODO.md                 # Tarefas de desenvolvimento
└── ESTRUTURA.md            # Este arquivo
```

---

## Fluxo de Dados

### Autenticação (quando implementada)

```
1. User faz login → LoginScreen
2. Supabase Auth valida → lib/supabase.ts
3. Session salva → AuthContext
4. Redirect baseado em role → middleware.ts
   - admin → /coach
   - student → /student
```

### Aluno vê treino do dia

```
1. StudentApp renderiza
2. useEffect chama getTodayWorkout(userId) → lib/supabase.ts
3. Supabase retorna dados → workouts table (RLS ativo)
4. Estado atualiza → setTodayWorkout()
5. UI renderiza com dados
```

### Treinador prescreve treino

```
1. CoachDashboard renderiza
2. Coach clica "Prescrever Treino"
3. Modal abre → WorkoutModal (a criar)
4. Coach preenche formulário
5. Submit → createWorkout() → lib/supabase.ts
6. Supabase insere → workouts table
7. Lista atualiza
```

---

## Convenções de Código

### Nomenclatura

- **Componentes:** PascalCase (`StudentApp.tsx`)
- **Funções:** camelCase (`getTodayWorkout`)
- **Constantes:** UPPER_SNAKE_CASE (`MOCK_STUDENTS`)
- **Tipos:** PascalCase (`Profile`, `Workout`)

### Organização de Imports

```typescript
// 1. Bibliotecas externas
import { useState } from 'react'
import { useRouter } from 'next/navigation'

// 2. Ícones
import { LogOut, Activity } from 'lucide-react'

// 3. Libs internas
import { getTodayWorkout } from '@/lib/supabase'

// 4. Componentes
import StudentApp from '@/components/StudentApp'

// 5. Tipos
import type { Workout } from '@/types'
```

### Estrutura de Componente

```typescript
'use client' // Se usa hooks/interatividade

// Imports
import { useState } from 'react'
import { Icon } from 'lucide-react'

// Types/Interfaces
interface Props {
  // ...
}

// Componente
export default function MyComponent({ prop }: Props) {
  // Estados
  const [state, setState] = useState()

  // Efeitos
  useEffect(() => {}, [])

  // Funções auxiliares
  const handleClick = () => {}

  // Render
  return (
    <div></div>
  )
}
```

---

## Paths Aliases

Configurado em `tsconfig.json`:

```typescript
{
  "paths": {
    "@/*": ["./*"]
  }
}
```

**Uso:**
```typescript
import { supabase } from '@/lib/supabase'
import StudentApp from '@/components/StudentApp'
import type { Workout } from '@/types'
```

**Benefícios:**
- Imports limpos
- Fácil refatoração
- Evita `../../../`

---

## Estado Atual vs. Futuro

### Implementado (MVP Semi-estruturado)

- Estrutura completa de pastas
- Componentes visuais completos
- Integração Supabase preparada (usando mocks)
- PWA configurado (falta ícones)
- Schema do banco pronto

### Próximos Passos

1. Implementar autenticação real
2. Substituir mocks por dados do Supabase
3. Criar CRUD de treinos
4. Criar CRUD de alunos

---

## Comandos Úteis

```bash
# Desenvolvimento
npm run dev

# Build
npm run build
npm start

# Lint
npm run lint

# Adicionar nova página
# Criar: app/nova-rota/page.tsx

# Adicionar novo componente
# Criar: components/NovoComponente.tsx
```

---

**Desenvolvido com Next.js 14 + Supabase + Tailwind CSS**
