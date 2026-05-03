import api from './api'
import type {
  ApiResponse, Page,
  OrdemServico, OrdemServicoRequest, OrdemParams,
  AlterarStatusRequest, ItemOSRequest, ItemOS, HistoricoOS
} from '@/types'

export const ordemService = {
  async listar(params: OrdemParams = {}): Promise<Page<OrdemServico>> {
    const response = await api.get<ApiResponse<Page<OrdemServico>>>('/ordens', { params })
    return response.data.dados
  },

  async buscarPorId(id: number): Promise<OrdemServico> {
    const response = await api.get<ApiResponse<OrdemServico>>(`/ordens/${id}`)
    return response.data.dados
  },

  async criar(data: OrdemServicoRequest): Promise<OrdemServico> {
    const response = await api.post<ApiResponse<OrdemServico>>('/ordens', data)
    return response.data.dados
  },

  async alterarStatus(id: number, data: AlterarStatusRequest): Promise<OrdemServico> {
    const response = await api.patch<ApiResponse<OrdemServico>>(`/ordens/${id}/status`, data)
    return response.data.dados
  },

  async adicionarItem(ordemId: number, data: ItemOSRequest): Promise<ItemOS> {
    const response = await api.post<ApiResponse<ItemOS>>(`/ordens/${ordemId}/itens`, data)
    return response.data.dados
  },

  async removerItem(ordemId: number, itemId: number): Promise<void> {
    await api.delete(`/ordens/${ordemId}/itens/${itemId}`)
  },

  async buscarHistorico(id: number): Promise<HistoricoOS[]> {
    const response = await api.get<ApiResponse<HistoricoOS[]>>(`/ordens/${id}/historico`)
    return response.data.dados
  },
}
