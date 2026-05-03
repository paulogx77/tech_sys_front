import api from './api'
import type { ApiResponse, LoginRequest, LoginResponse } from '@/types'

export const authService = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await api.post<ApiResponse<LoginResponse>>('/auth/login', data)
    return response.data.dados
  },

  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
  },

  getToken(): string | null {
    return localStorage.getItem('token')
  },

  getUsuario(): LoginResponse | null {
    const raw = localStorage.getItem('usuario')
    return raw ? JSON.parse(raw) : null
  },

  isAutenticado(): boolean {
    return !!this.getToken()
  },

  salvarSessao(data: LoginResponse) {
    localStorage.setItem('token', data.token)
    localStorage.setItem('usuario', JSON.stringify(data))
  },
}
