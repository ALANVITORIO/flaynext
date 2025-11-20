'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { LogOut, CheckCircle, Flame, Activity } from 'lucide-react'
import { getTodayWorkout, completeWorkout, Workout } from '@/lib/supabase'

// MOCK DATA - Remover quando integrar autenticação real
const MOCK_WORKOUT: Workout = {
  id: '101',
  student_id: '1',
  coach_id: '1',
  date: new Date().toISOString().split('T')[0],
  scheduled_date: new Date().toISOString().split('T')[0],
  title: 'Caminhada + Trote',
  description: '10min Caminhada + 5x (2min Trote / 2min Caminhada)',
  target_zone: 'Z1-Z2',
  is_completed: false,
  rpe: null,
  student_feedback: null,
  completed_at: null,
  created_at: new Date().toISOString(),
}

export default function StudentApp() {
  const router = useRouter()
  const [todayWorkout, setTodayWorkout] = useState<Workout | null>(MOCK_WORKOUT)
  const [showFeedback, setShowFeedback] = useState(false)
  const [rpe, setRpe] = useState(5)
  const [loading, setLoading] = useState(false)

  // TODO: Implementar autenticação e buscar treino real
  // useEffect(() => {
  //   const fetchWorkout = async () => {
  //     try {
  //       const workout = await getTodayWorkout(userId)
  //       setTodayWorkout(workout)
  //     } catch (error) {
  //       console.error('Erro ao buscar treino:', error)
  //     }
  //   }
  //   fetchWorkout()
  // }, [])

  const handleComplete = async () => {
    if (!todayWorkout) return

    setLoading(true)
    try {
      // TODO: Descomentar quando integrar Supabase
      // const updated = await completeWorkout(todayWorkout.id, rpe)
      // setTodayWorkout(updated)

      // Mock update
      setTodayWorkout({ ...todayWorkout, is_completed: true, rpe: rpe })
      setShowFeedback(false)
    } catch (error) {
      console.error('Erro ao completar treino:', error)
      alert('Erro ao salvar. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    // TODO: Implementar logout do Supabase
    router.push('/')
  }

  const formatDate = () => {
    const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
    const today = new Date()
    return `${days[today.getDay()]}, ${today.getDate()} ${months[today.getMonth()]}`
  }

  if (!todayWorkout) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-12 h-12 text-slate-300 mx-auto mb-4 animate-pulse" />
          <p className="text-slate-500">Nenhum treino para hoje</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24 font-sans">
      <header className="bg-white p-6 shadow-sm sticky top-0 z-20 flex justify-between items-center">
        <div>
          <h2 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">Hoje</h2>
          <p className="text-xl font-bold text-slate-900">{formatDate()}</p>
        </div>
        <button
          onClick={handleLogout}
          className="p-2 bg-slate-100 rounded-full text-slate-500 hover:text-red-500 transition"
        >
          <LogOut size={18} />
        </button>
      </header>

      <main className="p-5 space-y-6">
        {/* Card de Status */}
        {!todayWorkout.is_completed && (
          <div className="bg-orange-50 border border-orange-100 p-4 rounded-2xl flex items-center gap-3">
            <Flame className="text-orange-500" size={20} />
            <p className="text-orange-800 text-sm font-medium">Você tem um treino pendente!</p>
          </div>
        )}

        {/* Card Principal do Treino */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200 overflow-hidden border border-slate-100 relative">
          <div className={`h-3 w-full ${todayWorkout.is_completed ? 'bg-green-500' : 'bg-blue-600'}`} />

          <div className="p-6">
            <div className="flex justify-between items-start mb-6">
              <span className="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Corrida
              </span>
              {todayWorkout.is_completed && <CheckCircle className="text-green-500 drop-shadow-sm" size={28} />}
            </div>

            <h1 className="text-3xl font-extrabold text-slate-900 mb-2 leading-tight">{todayWorkout.title}</h1>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-sm font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                Alvo: {todayWorkout.target_zone}
              </span>
            </div>

            <div className="prose prose-slate text-slate-600 mb-8 leading-relaxed whitespace-pre-line">
              {todayWorkout.description}
            </div>

            {!todayWorkout.is_completed ? (
              <button
                onClick={() => setShowFeedback(true)}
                className="w-full bg-blue-600 active:bg-blue-700 text-white text-lg font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 transition-all transform active:scale-95"
              >
                Marcar como Concluído
              </button>
            ) : (
              <div className="bg-green-50 p-5 rounded-2xl border border-green-100 text-center">
                <p className="text-green-800 font-bold text-lg">Treino Realizado!</p>
                <div className="flex justify-center items-center gap-2 text-green-700 mt-1">
                  <Activity size={16} />
                  <span>RPE: {todayWorkout.rpe}/10</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Modal de Feedback RPE */}
      {showFeedback && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center z-50">
          <div className="bg-white w-full max-w-md sm:rounded-3xl rounded-t-3xl p-8 animate-slide-up">
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6"></div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Como foi o treino?</h3>
            <p className="text-slate-500 mb-8">Classifique a percepção de esforço.</p>

            <div className="mb-8">
              <div className="flex justify-between mb-4 px-2">
                <span className="text-xs font-bold text-slate-400">MUITO LEVE</span>
                <span className="text-xs font-bold text-slate-400">EXAUSTIVO</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={rpe}
                onChange={(e) => setRpe(Number(e.target.value))}
                className="w-full h-4 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="text-center mt-4">
                <span className="text-4xl font-black text-blue-600">{rpe}</span>
                <span className="text-slate-400 text-xl font-medium">/10</span>
              </div>
            </div>

            <button
              onClick={handleComplete}
              disabled={loading}
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {loading ? 'Salvando...' : 'Salvar Feedback'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
