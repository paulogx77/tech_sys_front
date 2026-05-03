import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Package,
  DollarSign,
  BarChart3,
  Wrench,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface SidebarProps {
  open: boolean
  onClose: () => void
}

const navItems = [
  { to: '/',          label: 'Dashboard',  icon: LayoutDashboard, end: true },
  { to: '/clientes',  label: 'Clientes',   icon: Users },
  { to: '/ordens',    label: 'Ordens de Serviço', icon: ClipboardList },
  { to: '/estoque',   label: 'Estoque',    icon: Package },
  { to: '/financeiro',label: 'Financeiro', icon: DollarSign },
  { to: '/relatorios',label: 'Relatórios', icon: BarChart3 },
]

export function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {/* Overlay mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'fixed top-0 left-0 h-full w-60 z-30 flex flex-col',
          'bg-[hsl(var(--sidebar))] border-r border-[hsl(var(--sidebar-border))]',
          'transition-transform duration-250 ease-out',
          'lg:translate-x-0 lg:static lg:z-auto',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-[hsl(var(--sidebar-border))]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
              <Wrench className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-semibold">TechSys</span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-white/50 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="text-white/30 text-xs font-medium uppercase tracking-widest px-3 mb-3">
            Menu
          </p>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors',
                  isActive
                    ? 'bg-[hsl(var(--sidebar-accent))] text-white font-medium'
                    : 'text-[hsl(var(--sidebar-foreground))] opacity-70 hover:opacity-100 hover:bg-white/5'
                )
              }
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Versão */}
        <div className="px-5 py-4 border-t border-[hsl(var(--sidebar-border))]">
          <p className="text-white/25 text-xs">v0.1.0 — Dev</p>
        </div>
      </aside>
    </>
  )
}
