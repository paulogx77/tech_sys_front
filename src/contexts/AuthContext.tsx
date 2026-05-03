import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { authService } from '@/services/auth.service'
import type { LoginRequest, LoginResponse } from '@/types'

interface AuthContextType {
  usuario: LoginResponse | null
  isAutenticado: boolean
  login: (data: LoginRequest) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<LoginResponse | null>(
    () => authService.getUsuario()
  )

  const login = useCallback(async (data: LoginRequest) => {
    const response = await authService.login(data)
    authService.salvarSessao(response)
    setUsuario(response)
  }, [])

  const logout = useCallback(() => {
    authService.logout()
    setUsuario(null)
  }, [])

  return (
    <AuthContext.Provider value={{ usuario, isAutenticado: !!usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider')
  return ctx
}
