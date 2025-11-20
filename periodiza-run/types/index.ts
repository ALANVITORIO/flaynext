// Tipos globais do projeto Periodiza Run

export type UserRole = 'admin' | 'student'

export type AthleteLevel = 'Iniciante' | 'Intermediário' | 'Avançado'

export interface Profile {
  id: string
  email: string | null
  full_name: string | null
  role: UserRole
  level: AthleteLevel | string | null
  vdot: number | null
  max_hr: number | null
  created_at: string
}

export interface Workout {
  id: string
  student_id: string
  coach_id: string | null
  scheduled_date: string
  title: string
  description: string | null
  target_zone: string | null
  is_completed: boolean
  rpe: number | null
  student_feedback: string | null
  completed_at: string | null
  created_at: string
}

export interface CreateWorkoutInput {
  student_id: string
  coach_id?: string
  scheduled_date: string
  title: string
  description?: string
  target_zone?: string
}

export interface UpdateWorkoutInput {
  title?: string
  description?: string
  target_zone?: string
  scheduled_date?: string
}

export interface CompleteWorkoutInput {
  workout_id: string
  rpe: number
  student_feedback?: string
}

// Tipo para o contexto de autenticação (quando implementado)
export interface AuthUser {
  id: string
  email: string
  role: UserRole
  profile: Profile
}

// Tipo para filtros de busca
export interface WorkoutFilters {
  student_id?: string
  date_from?: string
  date_to?: string
  is_completed?: boolean
}
