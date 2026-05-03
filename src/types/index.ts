// =============================================
// Tipos espelhando as entidades do backend
// =============================================

export interface ApiResponse<T> {
  sucesso: boolean
  mensagem?: string
  dados: T
  timestamp: string
}

export interface Page<T> {
  content: T[]
  totalElements: number
  totalPages: number
  number: number
  size: number
  first: boolean
  last: boolean
}

// --- Auth ---
export interface LoginRequest {
  email: string
  senha: string
}

export interface LoginResponse {
  token: string
  nome: string
  email: string
  role: 'ADMIN' | 'TECNICO' | 'ATENDENTE'
}

// --- Cliente ---
export interface Cliente {
  id: number
  nome: string
  cpf?: string
  telefone: string
  email?: string
  logradouro?: string
  numero?: string
  complemento?: string
  bairro?: string
  cidade?: string
  estado?: string
  cep?: string
  observacoes?: string
  ativo: boolean
  criadoEm: string
}

export interface ClienteRequest {
  nome: string
  cpf?: string
  telefone: string
  email?: string
  logradouro?: string
  numero?: string
  complemento?: string
  bairro?: string
  cidade?: string
  estado?: string
  cep?: string
  observacoes?: string
}

// --- Aparelho ---
export type TipoAparelho = 'CELULAR' | 'NOTEBOOK' | 'DESKTOP' | 'TABLET' | 'SMARTWATCH' | 'CONSOLE' | 'OUTRO'

export interface Aparelho {
  id: number
  clienteId: number
  tipo: TipoAparelho
  marca: string
  modelo: string
  numeroSerie?: string
  imei?: string
  cor?: string
  senha?: string
  observacoes?: string
}

export interface AparelhoRequest {
  tipo: TipoAparelho
  marca: string
  modelo: string
  numeroSerie?: string
  imei?: string
  cor?: string
  senha?: string
  observacoes?: string
}

// --- Ordem de Serviço ---
export type StatusOS =
  | 'RECEBIDO'
  | 'EM_ANALISE'
  | 'AGUARDANDO_APROVACAO'
  | 'APROVADO'
  | 'EM_ANDAMENTO'
  | 'AGUARDANDO_PECA'
  | 'CONCLUIDO'
  | 'ENTREGUE'
  | 'CANCELADO'

export type TipoItemOS = 'PECA' | 'SERVICO'

export type FormaPagamento = 'DINHEIRO' | 'PIX' | 'CARTAO_CREDITO' | 'CARTAO_DEBITO' | 'BOLETO'

export interface ItemOS {
  id: number
  descricao: string
  quantidade: number
  precoUnitario: number
  subtotal: number
  tipo: TipoItemOS
  pecaId?: number
}

export interface HistoricoOS {
  id: number
  statusAnterior?: StatusOS
  statusNovo: StatusOS
  observacao?: string
  criadoEm: string
}

export interface OrdemServico {
  id: number
  numero: string
  clienteId: number
  clienteNome: string
  aparelhoId: number
  aparelhoDescricao: string
  tecnicoId?: number
  tecnicoNome?: string
  status: StatusOS
  defeitoRelatado: string
  laudoTecnico?: string
  observacoesInternas?: string
  valorMaoObra: number
  valorPecas: number
  desconto: number
  valorTotal: number
  formaPagamento?: FormaPagamento
  dataPrevisao?: string
  dataConclusao?: string
  dataEntrega?: string
  itens: ItemOS[]
  historico: HistoricoOS[]
  criadoEm: string
}

export interface OrdemServicoRequest {
  clienteId: number
  aparelhoId: number
  defeitoRelatado: string
  dataPrevisao?: string
  observacoesInternas?: string
}

export interface AlterarStatusRequest {
  novoStatus: StatusOS
  observacao?: string
}

export interface ItemOSRequest {
  descricao: string
  quantidade: number
  precoUnitario: number
  tipo: TipoItemOS
  pecaId?: number
}

// --- Peça / Estoque ---
export interface Peca {
  id: number
  categoriaId?: number
  nome: string
  descricao?: string
  codigoInterno?: string
  quantidade: number
  estoqueMinimo: number
  precoCusto: number
  precoVenda: number
  ativo: boolean
  estaBaixoEstoqueMinimo: boolean
}

// --- Financeiro ---
export type TipoLancamento = 'RECEITA' | 'DESPESA'

export interface Lancamento {
  id: number
  ordemId?: number
  tipo: TipoLancamento
  descricao: string
  valor: number
  formaPagamento?: FormaPagamento
  categoria?: string
  dataLancamento: string
  observacao?: string
  criadoEm: string
}

export interface ResumoFinanceiro {
  totalReceitas: number
  totalDespesas: number
  saldo: number
  periodo: string
}

// --- Filtros / Params ---
export interface ClienteParams {
  nome?: string
  cpf?: string
  telefone?: string
  page?: number
  size?: number
}

export interface OrdemParams {
  status?: StatusOS
  clienteId?: number
  dataInicio?: string
  dataFim?: string
  page?: number
  size?: number
}
