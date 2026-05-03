import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import { Wrench, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import toast from 'react-hot-toast'

const loginSchema = z.object({
  email: z.string().email('E-mail inválido'),
  senha: z.string().min(1, 'Senha obrigatória'),
})

type LoginForm = z.infer<typeof loginSchema>

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  })

  async function onSubmit(data: LoginForm) {
    try {
      await login(data)
      navigate('/', { replace: true })
    } catch {
      toast.error('E-mail ou senha incorretos')
    }
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Painel esquerdo */}
      <div className="hidden lg:flex w-1/2 bg-[hsl(var(--sidebar))] flex-col justify-between p-12">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <Wrench className="w-5 h-5 text-white" />
          </div>
          <span className="text-white font-semibold text-lg">TechSys</span>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-[hsl(var(--sidebar-foreground))] text-sm font-medium uppercase tracking-widest opacity-60">
              Sistema de gestão
            </p>
            <h1 className="text-white text-4xl font-bold leading-tight">
              Controle total<br />da sua assistência.
            </h1>
          </div>
          <p className="text-[hsl(var(--sidebar-foreground))] opacity-60 text-sm leading-relaxed max-w-xs">
            Ordens de serviço, estoque, clientes e financeiro em um só lugar.
          </p>
        </div>

        {/* Stats decorativas */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'OS registradas', value: '—' },
            { label: 'Clientes', value: '—' },
            { label: 'Peças em estoque', value: '—' },
            { label: 'Faturamento', value: '—' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/5 rounded-lg p-4 border border-white/10">
              <p className="text-white/40 text-xs mb-1">{stat.label}</p>
              <p className="text-white font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Painel direito — formulário */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm space-y-8 animate-fade-in">

          {/* Logo mobile */}
          <div className="flex lg:hidden items-center gap-3 justify-center">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-lg">TechSys</span>
          </div>

          <Card className="border-0 shadow-none">
            <CardHeader className="px-0 pt-0">
              <CardTitle className="text-2xl">Entrar</CardTitle>
              <CardDescription>
                Acesse com suas credenciais para continuar
              </CardDescription>
            </CardHeader>

            <CardContent className="px-0">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    autoComplete="email"
                    {...register('email')}
                    className={errors.email ? 'border-destructive focus-visible:ring-destructive' : ''}
                  />
                  {errors.email && (
                    <p className="text-destructive text-xs">{errors.email.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="senha">Senha</Label>
                  <div className="relative">
                    <Input
                      id="senha"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      autoComplete="current-password"
                      {...register('senha')}
                      className={errors.senha ? 'border-destructive focus-visible:ring-destructive pr-10' : 'pr-10'}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(v => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.senha && (
                    <p className="text-destructive text-xs">{errors.senha.message}</p>
                  )}
                </div>

                <Button type="submit" className="w-full" loading={isSubmitting}>
                  Entrar
                </Button>
              </form>
            </CardContent>
          </Card>

          <p className="text-center text-xs text-muted-foreground">
            TechSys — Sistema de Assistência Técnica
          </p>
        </div>
      </div>
    </div>
  )
}
