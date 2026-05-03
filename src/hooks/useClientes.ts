import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { clienteService } from '@/services/cliente.service'
import type { ClienteParams, ClienteRequest } from '@/types'
import toast from 'react-hot-toast'

export const CLIENTES_KEY = 'clientes'

export function useClientes(params: ClienteParams = {}) {
  return useQuery({
    queryKey: [CLIENTES_KEY, params],
    queryFn: () => clienteService.listar(params),
  })
}

export function useCliente(id: number) {
  return useQuery({
    queryKey: [CLIENTES_KEY, id],
    queryFn: () => clienteService.buscarPorId(id),
    enabled: !!id,
  })
}

export function useAparelhos(clienteId: number) {
  return useQuery({
    queryKey: [CLIENTES_KEY, clienteId, 'aparelhos'],
    queryFn: () => clienteService.listarAparelhos(clienteId),
    enabled: !!clienteId,
  })
}

export function useCriarCliente() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: ClienteRequest) => clienteService.criar(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [CLIENTES_KEY] })
      toast.success('Cliente cadastrado com sucesso!')
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.mensagem ?? 'Erro ao cadastrar cliente')
    },
  })
}

export function useAtualizarCliente(id: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: ClienteRequest) => clienteService.atualizar(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [CLIENTES_KEY] })
      toast.success('Cliente atualizado!')
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.mensagem ?? 'Erro ao atualizar cliente')
    },
  })
}
