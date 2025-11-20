# Queries Úteis - Supabase SQL Editor

Coleção de queries SQL úteis para administração e desenvolvimento.

---

## Administração de Usuários

### Ver todos os perfis
```sql
select * from public.profiles
order by created_at desc;
```

### Tornar usuário admin
```sql
update public.profiles
set role = 'admin'
where email = 'email-do-treinador@email.com';
```

### Ver apenas alunos
```sql
select id, full_name, email, level
from public.profiles
where role = 'student'
order by full_name;
```

### Ver apenas admins
```sql
select id, full_name, email
from public.profiles
where role = 'admin';
```

### Atualizar nível de um aluno
```sql
update public.profiles
set level = 'Avançado'
where email = 'aluno@email.com';
```

### Deletar perfil (cuidado!)
```sql
-- ATENÇÃO: Isso também deleta o usuário do auth.users
delete from public.profiles
where email = 'usuario@email.com';
```

---

## Consultas de Treinos

### Ver todos os treinos
```sql
select
  w.*,
  s.full_name as student_name,
  c.full_name as coach_name
from public.workouts w
left join public.profiles s on w.student_id = s.id
left join public.profiles c on w.coach_id = c.id
order by w.scheduled_date desc;
```

### Treinos de hoje
```sql
select
  w.*,
  p.full_name as student_name
from public.workouts w
join public.profiles p on w.student_id = p.id
where w.scheduled_date = current_date
order by p.full_name;
```

### Treinos pendentes
```sql
select
  w.*,
  p.full_name as student_name
from public.workouts w
join public.profiles p on w.student_id = p.id
where w.is_completed = false
  and w.scheduled_date <= current_date
order by w.scheduled_date, p.full_name;
```

### Treinos concluídos esta semana
```sql
select
  w.*,
  p.full_name as student_name
from public.workouts w
join public.profiles p on w.student_id = p.id
where w.is_completed = true
  and w.completed_at >= date_trunc('week', current_date)
order by w.completed_at desc;
```

### Treinos de um aluno específico
```sql
select *
from public.workouts
where student_id = 'uuid-do-aluno'
order by scheduled_date desc;
```

### Criar treino manualmente
```sql
insert into public.workouts (
  student_id,
  coach_id,
  scheduled_date,
  title,
  description,
  target_zone
) values (
  'uuid-do-aluno',
  'uuid-do-coach',
  '2024-01-20',
  'Treino Intervalado 5x1km',
  'Aquecimento: 15min Z1
5x (1km Z4 / 2min recuperação)
Volta à calma: 10min Z1',
  'Z4 (160-170bpm)'
);
```

---

## Estatísticas

### Taxa de conclusão por aluno
```sql
select
  p.full_name,
  count(*) as total_treinos,
  sum(case when w.is_completed then 1 else 0 end) as concluidos,
  round(
    100.0 * sum(case when w.is_completed then 1 else 0 end) / count(*),
    2
  ) as taxa_conclusao
from public.workouts w
join public.profiles p on w.student_id = p.id
group by p.full_name
order by taxa_conclusao desc;
```

### RPE médio por aluno (últimos 30 dias)
```sql
select
  p.full_name,
  round(avg(w.rpe), 1) as rpe_medio,
  count(*) as treinos_concluidos
from public.workouts w
join public.profiles p on w.student_id = p.id
where w.is_completed = true
  and w.rpe is not null
  and w.completed_at >= current_date - interval '30 days'
group by p.full_name
order by rpe_medio desc;
```

### Treinos mais comuns
```sql
select
  title,
  count(*) as quantidade
from public.workouts
group by title
order by quantidade desc
limit 10;
```

### Atividade semanal
```sql
select
  date_trunc('week', scheduled_date) as semana,
  count(*) as treinos_prescritos,
  sum(case when is_completed then 1 else 0 end) as concluidos
from public.workouts
where scheduled_date >= current_date - interval '90 days'
group by semana
order by semana desc;
```

---

## Manutenção

### Deletar treinos antigos (mais de 1 ano)
```sql
-- CUIDADO: Backup primeiro!
delete from public.workouts
where scheduled_date < current_date - interval '1 year';
```

### Resetar status de conclusão (útil em testes)
```sql
-- APENAS EM DESENVOLVIMENTO!
update public.workouts
set
  is_completed = false,
  rpe = null,
  student_feedback = null,
  completed_at = null
where scheduled_date = current_date;
```

### Ver tamanho das tabelas
```sql
select
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
from pg_tables
where schemaname = 'public'
order by pg_total_relation_size(schemaname||'.'||tablename) desc;
```

---

## Segurança (RLS)

### Ver todas as policies
```sql
select
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual
from pg_policies
where schemaname = 'public'
order by tablename, policyname;
```

### Testar RLS como usuário específico
```sql
-- Define o contexto de um usuário
set local role authenticated;
set local request.jwt.claim.sub = 'uuid-do-usuario';

-- Agora execute queries para ver o que esse usuário veria
select * from public.workouts;

-- Resetar
reset role;
```

---

## Triggers e Funções

### Ver todas as funções
```sql
select
  routine_name,
  routine_type,
  data_type
from information_schema.routines
where routine_schema = 'public'
order by routine_name;
```

### Ver todos os triggers
```sql
select
  trigger_name,
  event_object_table,
  action_statement
from information_schema.triggers
where trigger_schema = 'public'
order by event_object_table, trigger_name;
```

---

## Backup e Restore

### Exportar dados (use o dashboard do Supabase)
- Vá em **Database** > **Backups**
- Clique em "Download Backup"

### Dump de uma tabela específica (via psql)
```bash
# No terminal (precisa do psql instalado)
pg_dump -h db.xxxx.supabase.co \
  -U postgres \
  -t public.workouts \
  > workouts_backup.sql
```

---

**Lembre-se:** Sempre faça backup antes de executar queries de UPDATE ou DELETE em produção!
