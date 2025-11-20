'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import LoginScreen from '@/components/LoginScreen'

export default function Home() {
  const router = useRouter()

  const handleLogin = (role: 'admin' | 'student') => {
    // TODO: Implementar autenticação real com Supabase
    // Por enquanto, apenas redireciona baseado no role
    if (role === 'admin') {
      router.push('/coach')
    } else {
      router.push('/student')
    }
  }

  return <LoginScreen onLogin={handleLogin} />
}
