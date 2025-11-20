-- ============================================
-- PERIODIZA RUN - SCHEMA DO BANCO DE DADOS
-- ============================================
-- Execute este script no SQL Editor do Supabase
-- para criar toda a estrutura do banco de dados
-- ============================================

-- 1. TABELA DE PERFIS (Vinculada ao auth.users)
-- Esta tabela armazena informações adicionais dos usuários
create table public.profiles (
  id uuid not null references auth.users on delete cascade primary key,
  email text,
  full_name text,
  role text check (role in ('admin', 'student')) default 'student',
  level text, -- Ex: Iniciante, Intermediário, Avançado

  -- Dados Fisiológicos Básicos
  vdot numeric, -- VDOT para cálculos de pace
  max_hr int,   -- Frequência cardíaca máxima

  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 2. TABELA DE TREINOS
-- Armazena os treinos prescritos e seus feedbacks
create table public.workouts (
  id uuid default uuid_generate_v4() primary key,
  student_id uuid references public.profiles(id) not null,
  coach_id uuid references public.profiles(id), -- Quem prescreveu

  scheduled_date date not null,

  -- Conteúdo do Treino
  title text not null, -- Ex: "Longo 12km"
  description text, -- Detalhes do treino
  target_zone text, -- Ex: "Z2 (130-145bpm)"

  -- Feedback do Aluno
  is_completed boolean default false,
  rpe int, -- Escala de esforço (1-10)
  student_feedback text,
  completed_at timestamp with time zone,

  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 3. TRIGGER PARA CRIAR PERFIL AUTOMATICAMENTE
-- Quando um novo usuário é criado no auth.users,
-- cria automaticamente um perfil correspondente
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', 'student');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 4. POLÍTICAS DE SEGURANÇA (RLS - Row Level Security)
-- Garante que cada usuário só veja seus próprios dados

-- Habilitar RLS nas tabelas
alter table public.profiles enable row level security;
alter table public.workouts enable row level security;

-- POLICIES PARA PROFILES

-- Admin vê todos os perfis
create policy "Admin full access on profiles" on public.profiles
  for all using (
    auth.uid() in (
      select id from public.profiles where role = 'admin'
    )
  );

-- Aluno vê apenas o próprio perfil
create policy "Student view own profile" on public.profiles
  for select using (auth.uid() = id);

-- Aluno pode atualizar apenas o próprio perfil
create policy "Student update own profile" on public.profiles
  for update using (auth.uid() = id);

-- POLICIES PARA WORKOUTS

-- Admin vê todos os treinos
create policy "Admin full access on workouts" on public.workouts
  for all using (
    auth.uid() in (
      select id from public.profiles where role = 'admin'
    )
  );

-- Aluno vê apenas os próprios treinos
create policy "Student view own workouts" on public.workouts
  for select using (auth.uid() = student_id);

-- Aluno pode atualizar apenas os próprios treinos
-- (para marcar como concluído e enviar feedback)
create policy "Student update own workouts" on public.workouts
  for update using (auth.uid() = student_id);

-- ============================================
-- ÍNDICES PARA PERFORMANCE
-- ============================================

-- Índice para buscar treinos por data
create index workouts_scheduled_date_idx on public.workouts(scheduled_date);

-- Índice para buscar treinos de um aluno específico
create index workouts_student_id_idx on public.workouts(student_id);

-- Índice para buscar treinos pendentes
create index workouts_is_completed_idx on public.workouts(is_completed);

-- ============================================
-- DADOS INICIAIS (OPCIONAL)
-- ============================================

-- Descomentar as linhas abaixo se quiser criar um usuário admin inicial
-- IMPORTANTE: Substitua 'seu-user-id-aqui' pelo ID do usuário que será admin

-- update public.profiles
-- set role = 'admin'
-- where id = 'seu-user-id-aqui';

-- ============================================
-- QUERIES ÚTEIS PARA TESTES
-- ============================================

-- Ver todos os perfis
-- select * from public.profiles;

-- Ver todos os treinos
-- select * from public.workouts;

-- Ver treinos de hoje
-- select * from public.workouts where scheduled_date = current_date;

-- Ver treinos pendentes
-- select * from public.workouts where is_completed = false;
