import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, ROLES } from './context/AuthContext'
import MisInscripciones from './pages/MisInscripciones'
import Login from './pages/Login'
import Registro from './pages/Registro'
import ProtectedRoute from './routes/ProtectedRoute'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Registro />} />
          <Route
            element={
              <ProtectedRoute
                allowedRoles={[ROLES.ESTUDIANTE]}
                devBypass={import.meta.env.DEV}
              />
            }
          >
            <Route path="/mis-inscripciones" element={<MisInscripciones />} />
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
