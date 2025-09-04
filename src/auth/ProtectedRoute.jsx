import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'

export default function ProtectedRoute({ children }) {
  const { logged } = useAuth()
  return logged ? children : <Navigate to="/login" replace />
}
