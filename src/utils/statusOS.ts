import type { StatusOS } from '@/types'

export const STATUS_LABEL: Record<StatusOS, string> = {
  RECEBIDO:              'Recebido',
  EM_ANALISE:            'Em Análise',
  AGUARDANDO_APROVACAO:  'Aguard. Aprovação',
  APROVADO:              'Aprovado',
  EM_ANDAMENTO:          'Em Andamento',
  AGUARDANDO_PECA:       'Aguard. Peça',
  CONCLUIDO:             'Concluído',
  ENTREGUE:              'Entregue',
  CANCELADO:             'Cancelado',
}

// Classes CSS — adapte conforme seu design system
export const STATUS_COLOR: Record<StatusOS, string> = {
  RECEBIDO:              'bg-blue-100 text-blue-800',
  EM_ANALISE:            'bg-yellow-100 text-yellow-800',
  AGUARDANDO_APROVACAO:  'bg-orange-100 text-orange-800',
  APROVADO:              'bg-cyan-100 text-cyan-800',
  EM_ANDAMENTO:          'bg-purple-100 text-purple-800',
  AGUARDANDO_PECA:       'bg-rose-100 text-rose-800',
  CONCLUIDO:             'bg-green-100 text-green-800',
  ENTREGUE:              'bg-emerald-100 text-emerald-800',
  CANCELADO:             'bg-gray-100 text-gray-600',
}

// Transições válidas — espelha a máquina de estados do backend
export const TRANSICOES_VALIDAS: Record<StatusOS, StatusOS[]> = {
  RECEBIDO:              ['EM_ANALISE', 'CANCELADO'],
  EM_ANALISE:            ['AGUARDANDO_APROVACAO', 'EM_ANDAMENTO', 'CANCELADO'],
  AGUARDANDO_APROVACAO:  ['APROVADO', 'CANCELADO'],
  APROVADO:              ['EM_ANDAMENTO', 'CANCELADO'],
  EM_ANDAMENTO:          ['AGUARDANDO_PECA', 'CONCLUIDO', 'CANCELADO'],
  AGUARDANDO_PECA:       ['EM_ANDAMENTO', 'CANCELADO'],
  CONCLUIDO:             ['ENTREGUE'],
  ENTREGUE:              [],
  CANCELADO:             [],
}

export function getProximosStatus(atual: StatusOS): StatusOS[] {
  return TRANSICOES_VALIDAS[atual] ?? []
}
