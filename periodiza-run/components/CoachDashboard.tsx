'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Users, Activity, ChevronRight, LogOut, Plus, Calendar } from 'lucide-react'
import { getStudents, Profile } from '@/lib/supabase'

// MOCK DATA - Remover quando integrar autenticação real
const MOCK_STUDENTS: Profile[] = [
  {
    id: '1',
    email: 'joao@email.com',
    full_name: 'João Silva',
    role: 'student',
    level: 'Iniciante',
    vdot: null,
    max_hr: null,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    email: 'maria@email.com',
    full_name: 'Maria Oliveira',
    role: 'student',
    level: 'Avançado',
    vdot: null,
    max_hr: null,
    created_at: new Date().toISOString(),
  },
]

export default function CoachDashboard() {
  const router = useRouter()
  const [students, setStudents] = useState<Profile[]>(MOCK_STUDENTS)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  // TODO: Implementar autenticação e buscar alunos reais
  // useEffect(() => {
  //   const fetchStudents = async () => {
  //     setLoading(true)
  //     try {
  //       const data = await getStudents()
  //       setStudents(data)
  //     } catch (error) {
  //       console.error('Erro ao buscar alunos:', error)
  //     } finally {
  //       setLoading(false)
  //     }
  //   }
  //   fetchStudents()
  // }, [])

  const handleLogout = () => {
    // TODO: Implementar logout do Supabase
    router.push('/')
  }

  const toggleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(students.map((s) => s.id))
    } else {
      setSelectedIds([])
    }
  }

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((sid) => sid !== id))
    } else {
      setSelectedIds([...selectedIds, id])
    }
  }

  const handlePrescribeWorkout = () => {
    // TODO: Abrir modal de prescrição de treino
    alert('Modal de Prescrição em Massa - A implementar')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 bg-white border-r border-gray-200 flex flex-col items-center lg:items-stretch py-6">
        <div className="mb-8 px-4 flex justify-center lg:justify-start items-center gap-3 text-blue-600">
          <Activity size={32} />
          <span className="hidden lg:block font-bold text-xl text-slate-900">Periodiza</span>
        </div>

        <nav className="flex-1 w-full space-y-2 px-2">
          <button className="w-full p-3 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center lg:justify-start gap-3 font-medium transition">
            <Users size={20} /> <span className="hidden lg:block">Alunos</span>
          </button>
          <button className="w-full p-3 text-gray-400 hover:bg-gray-50 rounded-xl flex items-center justify-center lg:justify-start gap-3 font-medium transition">
            <Calendar size={20} /> <span className="hidden lg:block">Agenda</span>
          </button>
        </nav>

        <div className="px-2">
          <button
            onClick={handleLogout}
            className="w-full p-3 text-red-400 hover:bg-red-50 rounded-xl flex items-center justify-center lg:justify-start gap-3 font-medium transition"
          >
            <LogOut size={20} /> <span className="hidden lg:block">Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 h-screen overflow-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Meus Alunos</h1>
            <p className="text-slate-500">Gerenciando {students.length} atletas</p>
          </div>
          <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition shadow-lg shadow-slate-200">
            <Plus size={18} /> Novo Aluno
          </button>
        </header>

        {/* Barra de Seleção em Massa */}
        {selectedIds.length > 0 && (
          <div className="bg-blue-600 text-white p-4 rounded-2xl mb-6 flex justify-between items-center shadow-xl shadow-blue-200 animate-slide-up">
            <div className="flex items-center gap-3">
              <span className="bg-blue-500 p-1 px-3 rounded-lg font-bold text-sm">{selectedIds.length}</span>
              <span className="font-medium">alunos selecionados</span>
            </div>
            <button
              onClick={handlePrescribeWorkout}
              className="bg-white text-blue-600 px-5 py-2 rounded-xl font-bold text-sm hover:bg-blue-50 transition"
            >
              Prescrever Treino
            </button>
          </div>
        )}

        {/* Tabela de Alunos */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <Activity className="w-8 h-8 text-slate-300 mx-auto mb-4 animate-pulse" />
              <p className="text-slate-500">Carregando alunos...</p>
            </div>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="p-4 w-14">
                    <input
                      type="checkbox"
                      className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      onChange={(e) => toggleSelectAll(e.target.checked)}
                      checked={selectedIds.length === students.length && students.length > 0}
                    />
                  </th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Nome</th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Nível</th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {students.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition group cursor-pointer">
                    <td className="p-4">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(student.id)}
                        onChange={() => toggleSelect(student.id)}
                        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{student.full_name}</div>
                      <div className="text-sm text-slate-400">{student.email}</div>
                    </td>
                    <td className="p-4">
                      <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">
                        {student.level || 'N/A'}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-green-600 bg-green-50 w-fit px-3 py-1 rounded-full">
                        <Activity size={14} /> <span className="text-xs font-bold">Ativo</span>
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <ChevronRight className="text-gray-300 group-hover:text-blue-600 transition" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  )
}
