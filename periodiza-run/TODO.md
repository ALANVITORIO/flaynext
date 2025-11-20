# Tarefas de Desenvolvimento - Periodiza Run

## Status Atual: MVP Semi-Estruturado

O projeto está montado com toda a base necessária. Os componentes usam dados mockados e precisam ser integrados com o Supabase.

---

## Prioridade ALTA (Essencial para MVP funcional)

### [ ] 1. Implementar Autenticação Supabase

**Objetivo:** Substituir login mockado por autenticação real

**Tarefas:**
- [ ] Criar contexto de autenticação (`contexts/AuthContext.tsx`)
- [ ] Implementar login com Supabase Auth
- [ ] Implementar logout
- [ ] Proteger rotas privadas (middleware)
- [ ] Persistir sessão do usuário
- [ ] Redirecionar baseado no role (admin/student)

**Arquivos a modificar:**
- `app/page.tsx`
- `components/LoginScreen.tsx`
- Criar: `contexts/AuthContext.tsx`
- Criar: `middleware.ts`

**Referência:** https://supabase.com/docs/guides/auth/auth-helpers/nextjs

---

### [ ] 2. Integrar Dados Reais (Substituir Mocks)

**Objetivo:** Conectar componentes ao banco de dados real

**Tarefas:**

#### StudentApp
- [ ] Buscar treino do dia via `getTodayWorkout()`
- [ ] Implementar `completeWorkout()` real
- [ ] Tratar casos sem treino
- [ ] Loading states
- [ ] Error handling

#### CoachDashboard
- [ ] Buscar lista de alunos via `getStudents()`
- [ ] Mostrar dados reais na tabela
- [ ] Loading states
- [ ] Error handling

**Arquivos a modificar:**
- `components/StudentApp.tsx`
- `components/CoachDashboard.tsx`

---

### [ ] 3. CRUD de Treinos

**Objetivo:** Permitir que o treinador prescreva treinos

**Tarefas:**
- [ ] Criar modal de prescrição de treino
- [ ] Formulário: título, descrição, zona alvo, data
- [ ] Prescrição individual (1 aluno)
- [ ] Prescrição em massa (múltiplos alunos, mesma data)
- [ ] Validação de campos
- [ ] Feedback de sucesso/erro

**Arquivos a criar:**
- `components/WorkoutModal.tsx`
- `components/WorkoutForm.tsx`

**Arquivos a modificar:**
- `components/CoachDashboard.tsx`

---

### [ ] 4. CRUD de Alunos

**Objetivo:** Gerenciar cadastro de alunos via interface

**Tarefas:**
- [ ] Modal de criação de aluno
- [ ] Integrar com Supabase Admin API (criar usuário auth)
- [ ] Formulário: nome, email, nível, VDOT, FC Max
- [ ] Edição de perfil do aluno
- [ ] Deletar aluno (com confirmação)
- [ ] Enviar email de convite automático

**Arquivos a criar:**
- `components/StudentModal.tsx`
- `components/StudentForm.tsx`

**Arquivos a modificar:**
- `components/CoachDashboard.tsx`

**Nota:** Criar usuário via API requer Service Role Key (backend)

---

## Prioridade MÉDIA (Melhorias importantes)

### [ ] 5. Calendário de Treinos

**Objetivo:** Visualizar treinos em formato de calendário

**Tarefas:**
- [ ] Criar componente de calendário
- [ ] Mostrar treinos por data
- [ ] Navegação entre meses
- [ ] Indicadores visuais (pendente/concluído)
- [ ] Click para ver detalhes

**Lib sugerida:** `react-day-picker` ou `@fullcalendar/react`

**Arquivos a criar:**
- `components/Calendar.tsx`
- `app/coach/calendar/page.tsx`

---

### [ ] 6. Histórico de Treinos

**Objetivo:** Ver treinos anteriores do aluno

**Tarefas:**
- [ ] Lista de treinos passados
- [ ] Filtros por data/status
- [ ] Paginação
- [ ] Ver detalhes + feedback

**Arquivos a criar:**
- `components/WorkoutHistory.tsx`
- `app/student/history/page.tsx`

---

### [ ] 7. Página de Perfil do Aluno

**Objetivo:** Aluno visualizar e editar seu perfil

**Tarefas:**
- [ ] Exibir dados do perfil
- [ ] Formulário de edição
- [ ] Atualizar informações pessoais
- [ ] Upload de foto (opcional)

**Arquivos a criar:**
- `app/student/profile/page.tsx`
- `components/ProfileForm.tsx`

---

## Prioridade BAIXA (Funcionalidades avançadas)

### [ ] 8. Dashboard de Estatísticas

**Objetivo:** Visualizar métricas e progresso

**Tarefas:**
- [ ] Taxa de conclusão de treinos
- [ ] RPE médio
- [ ] Gráfico de evolução
- [ ] Comparação entre alunos (coach)

**Libs sugeridas:** `recharts` ou `chart.js`

---

### [ ] 9. Notificações

**Objetivo:** Lembrar aluno sobre treino do dia

**Tarefas:**
- [ ] Configurar Push Notifications
- [ ] Notificar aluno 1h antes do treino
- [ ] Permitir configurar horário de notificação
- [ ] Notificar coach sobre feedback recebido

**Referência:** https://web.dev/push-notifications-overview/

---

### [ ] 10. Sistema de Templates

**Objetivo:** Reaproveitar treinos comuns

**Tarefas:**
- [ ] Criar biblioteca de templates
- [ ] Salvar treino como template
- [ ] Aplicar template a aluno
- [ ] Editar template

---

### [ ] 11. Cálculo Automático de Paces

**Objetivo:** Sugerir paces baseado em VDOT

**Tarefas:**
- [ ] Implementar fórmulas VDOT
- [ ] Calcular paces por zona
- [ ] Mostrar tabela de paces no perfil
- [ ] Usar em prescrição de treinos

**Referência:** Jack Daniels Running Formula

---

### [ ] 12. Exportação de Relatórios

**Objetivo:** Gerar relatórios em PDF/Excel

**Tarefas:**
- [ ] Relatório mensal de aluno
- [ ] Relatório de todos os alunos
- [ ] Exportar para PDF
- [ ] Exportar para Excel/CSV

**Libs sugeridas:** `jspdf`, `react-to-print`, `xlsx`

---

### [ ] 13. Testes Automatizados

**Objetivo:** Garantir qualidade do código

**Tarefas:**
- [ ] Configurar Jest + React Testing Library
- [ ] Testes unitários dos componentes
- [ ] Testes de integração com Supabase
- [ ] Testes E2E com Playwright

---

## Melhorias Técnicas

### [ ] 14. Otimizações

- [ ] Implementar cache de queries (React Query)
- [ ] Lazy loading de componentes
- [ ] Otimizar imagens
- [ ] Code splitting

### [ ] 15. Acessibilidade

- [ ] Adicionar labels ARIA
- [ ] Testar navegação por teclado
- [ ] Melhorar contraste de cores
- [ ] Testar com leitores de tela

### [ ] 16. SEO e Meta Tags

- [ ] Configurar meta tags personalizadas
- [ ] Adicionar OG tags
- [ ] Sitemap.xml
- [ ] robots.txt

---

## Bugs Conhecidos

Nenhum no momento (projeto novo).

---

## Notas de Desenvolvimento

### Ordem sugerida de implementação:

1. **Semana 1-2:** Autenticação + Integração real de dados
2. **Semana 3:** CRUD de Treinos
3. **Semana 4:** CRUD de Alunos
4. **Semana 5-6:** Calendário + Histórico
5. **Semana 7+:** Funcionalidades avançadas

---

**Última atualização:** 2024
