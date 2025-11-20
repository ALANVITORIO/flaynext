import { User, Users, Activity } from 'lucide-react'

interface LoginScreenProps {
  onLogin: (role: 'admin' | 'student') => void
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 font-sans">
      <div className="bg-white w-full max-w-sm p-8 rounded-3xl shadow-2xl">
        <div className="text-center mb-8">
          <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200">
            <Activity className="text-white w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Periodiza Run</h1>
          <p className="text-slate-500 text-sm">Acesso Exclusivo</p>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => onLogin('admin')}
            className="w-full bg-slate-900 text-white p-4 rounded-xl font-semibold hover:bg-slate-800 transition flex items-center justify-center gap-3"
          >
            <User size={18} /> Sou Treinador
          </button>
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink mx-4 text-slate-400 text-xs uppercase">Ou</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>
          <button
            onClick={() => onLogin('student')}
            className="w-full bg-blue-50 text-blue-700 border border-blue-100 p-4 rounded-xl font-semibold hover:bg-blue-100 transition flex items-center justify-center gap-3"
          >
            <Users size={18} /> Sou Aluno
          </button>
        </div>
      </div>
    </div>
  )
}
