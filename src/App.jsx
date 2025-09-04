import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext.jsx'
import ProtectedRoute from './auth/ProtectedRoute.jsx'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'
import IncidenciasAdd from './pages/Incidencias/Add.jsx'
import IncidenciasDelete from './pages/Incidencias/Delete.jsx'
import IncidenciasList from './pages/Incidencias/List.jsx'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/incidencias/add" element={<ProtectedRoute><IncidenciasAdd /></ProtectedRoute>} />
        <Route path="/incidencias/delete" element={<ProtectedRoute><IncidenciasDelete /></ProtectedRoute>} />
          <Route path="/incidencias/list" element={<ProtectedRoute><IncidenciasList /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}
