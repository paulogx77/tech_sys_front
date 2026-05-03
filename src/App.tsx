import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import LoginPage from './pages/LoginPage'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import { PlaceholderPage } from './components/ui/placeholder-page'

function RotaPrivada({ children }: { children: React.ReactNode }) {
  const { isAutenticado } = useAuth()
  return isAutenticado ? <>{children}</> : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/"
        element={
          <RotaPrivada>
            <Layout />
          </RotaPrivada>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="clientes/*"   element={<PlaceholderPage title="Clientes" />} />
        <Route path="ordens/*"     element={<PlaceholderPage title="Ordens de Serviço" />} />
        <Route path="estoque/*"    element={<PlaceholderPage title="Estoque" />} />
        <Route path="financeiro/*" element={<PlaceholderPage title="Financeiro" />} />
        <Route path="relatorios/*" element={<PlaceholderPage title="Relatórios" />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
