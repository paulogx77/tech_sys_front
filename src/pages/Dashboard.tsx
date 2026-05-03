import { ClipboardList, Users, Package, DollarSign, TrendingUp, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const stats = [
  { label: 'OS Abertas',      value: '—', icon: ClipboardList, color: 'text-blue-500',   bg: 'bg-blue-50' },
  { label: 'Clientes',        value: '—', icon: Users,         color: 'text-violet-500', bg: 'bg-violet-50' },
  { label: 'Itens em Estoque',value: '—', icon: Package,       color: 'text-amber-500',  bg: 'bg-amber-50' },
  { label: 'Faturamento Mês', value: '—', icon: DollarSign,    color: 'text-green-500',  bg: 'bg-green-50' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Cards de métricas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{label}</p>
                  <p className="text-2xl font-semibold">{value}</p>
                </div>
                <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Aviso de implementação */}
      <Card className="border-dashed">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2 text-muted-foreground">
            <TrendingUp className="w-4 h-4" />
            Em construção
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-3 text-sm text-muted-foreground">
            <AlertTriangle className="w-4 h-4 mt-0.5 text-amber-500 flex-shrink-0" />
            <p>
              O dashboard será preenchido com dados reais conforme os módulos forem integrados ao backend.
              Por enquanto, navegue pelo menu lateral para acessar as funcionalidades disponíveis.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
