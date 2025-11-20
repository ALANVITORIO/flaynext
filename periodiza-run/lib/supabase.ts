import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos do Database
export interface Profile {
  id: string
  email: string | null
  full_name: string | null
  role: 'admin' | 'student'
  level: string | null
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

// Funções auxiliares para queries comuns
export const getProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) throw error
  return data as Profile
}

export const getTodayWorkout = async (studentId: string) => {
  const today = new Date().toISOString().split('T')[0]
  const { data, error } = await supabase
    .from('workouts')
    .select('*')
    .eq('student_id', studentId)
    .eq('scheduled_date', today)
    .single()

  if (error && error.code !== 'PGRST116') throw error // PGRST116 = no rows
  return data as Workout | null
}

export const getStudents = async () => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'student')
    .order('full_name')

  if (error) throw error
  return data as Profile[]
}

export const completeWorkout = async (workoutId: string, rpe: number, feedback?: string) => {
  const { data, error } = await supabase
    .from('workouts')
    .update({
      is_completed: true,
      rpe,
      student_feedback: feedback,
      completed_at: new Date().toISOString()
    })
    .eq('id', workoutId)
    .select()
    .single()

  if (error) throw error
  return data as Workout
}

export const createWorkout = async (workout: Omit<Workout, 'id' | 'created_at' | 'is_completed' | 'completed_at' | 'rpe' | 'student_feedback'>) => {
  const { data, error } = await supabase
    .from('workouts')
    .insert(workout)
    .select()
    .single()

  if (error) throw error
  return data as Workout
}
