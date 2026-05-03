import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ordemService } from '@/services/ordem.service'
import type { OrdemParams, OrdemServicoRequest, AlterarStatusRequest, ItemOSRequest } from '@/types'
import toast from 'react-hot-toast'

export const ORDENS_KEY = 'ordens'

export function useOrdens(params: OrdemParams = {}) {
  return useQuery({
    queryKey: [ORDENS_KEY, params],
    queryFn: () => ordemService.listar(params),
  })
}

export function useOrdem(id: number) {
  return useQuery({
    queryKey: [ORDENS_KEY, id],
    queryFn: () => ordemService.buscarPorId(id),
    enabled: !!id,
  })
}

export function useHistoricoOS(id: number) {
  return useQuery({
    queryKey: [ORDENS_KEY, id, 'historico'],
    queryFn: () => ordemService.buscarHistorico(id),
    enabled: !!id,
  })
}

export function useCriarOrdem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: OrdemServicoRequest) => ordemService.criar(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ORDENS_KEY] })
      toast.success('Ordem de serviço criada!')
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.mensagem ?? 'Erro ao criar OS')
    },
  })
}

export function useAlterarStatus(ordemId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: AlterarStatusRequest) => ordemService.alterarStatus(ordemId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ORDENS_KEY] })
      toast.success('Status atualizado!')
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.mensagem ?? 'Transição de status inválida')
    },
  })
}

export function useAdicionarItem(ordemId: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: ItemOSRequest) => ordemService.adicionarItem(ordemId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ORDENS_KEY, ordemId] })
      toast.success('Item adicionado à OS!')
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.mensagem ?? 'Erro ao adicionar item')
    },
  })
}
