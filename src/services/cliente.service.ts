import api from './api'
import type { ApiResponse, Page, Cliente, ClienteRequest, ClienteParams, Aparelho, AparelhoRequest } from '@/types'

export const clienteService = {
  async listar(params: ClienteParams = {}): Promise<Page<Cliente>> {
    const response = await api.get<ApiResponse<Page<Cliente>>>('/clientes', { params })
    return response.data.dados
  },

  async buscarPorId(id: number): Promise<Cliente> {
    const response = await api.get<ApiResponse<Cliente>>(`/clientes/${id}`)
    return response.data.dados
  },

  async criar(data: ClienteRequest): Promise<Cliente> {
    const response = await api.post<ApiResponse<Cliente>>('/clientes', data)
    return response.data.dados
  },

  async atualizar(id: number, data: ClienteRequest): Promise<Cliente> {
    const response = await api.put<ApiResponse<Cliente>>(`/clientes/${id}`, data)
    return response.data.dados
  },

  async inativar(id: number): Promise<void> {
    await api.delete(`/clientes/${id}`)
  },

  // Aparelhos do cliente
  async listarAparelhos(clienteId: number): Promise<Aparelho[]> {
    const response = await api.get<ApiResponse<Aparelho[]>>(`/clientes/${clienteId}/aparelhos`)
    return response.data.dados
  },

  async criarAparelho(clienteId: number, data: AparelhoRequest): Promise<Aparelho> {
    const response = await api.post<ApiResponse<Aparelho>>(`/clientes/${clienteId}/aparelhos`, data)
    return response.data.dados
  },
}
