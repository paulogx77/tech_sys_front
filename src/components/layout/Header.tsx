import { Menu, LogOut, User } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useNavigate, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'

interface HeaderProps {
  onMenuToggle: () => void
}

const ROUTE_LABELS: Record<string, string> = {
  '/':           'Dashboard',
  '/clientes':   'Clientes',
  '/ordens':     'Ordens de Serviço',
  '/estoque':    'Estoque',
  '/financeiro': 'Financeiro',
  '/relatorios': 'Relatórios',
}

export function Header({ onMenuToggle }: HeaderProps) {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const pageTitle = ROUTE_LABELS[location.pathname] ?? 'TechSys'

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="h-16 border-b bg-card flex items-center justify-between px-4 lg:px-6 flex-shrink-0">
      <div className="flex items-center gap-4">
        {/* Hamburguer mobile */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden text-muted-foreground hover:text-foreground transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h2 className="font-semibold text-foreground">{pageTitle}</h2>
        </div>
      </div>

      {/* Usuário */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 text-sm">
          <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-3.5 h-3.5 text-primary" />
          </div>
          <span className="text-foreground font-medium">{usuario?.nome}</span>
          <span className="text-muted-foreground text-xs bg-muted px-2 py-0.5 rounded-full">
            {usuario?.role}
          </span>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
          title="Sair"
          className="text-muted-foreground hover:text-destructive"
        >
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    </header>
  )
}
