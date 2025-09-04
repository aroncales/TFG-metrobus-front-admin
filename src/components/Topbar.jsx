import React from 'react'
import { useAuth } from '../auth/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'

export default function Topbar() {
  const { logout, user } = useAuth()
  const nav = useNavigate()
  return (
    <div className="toolbar">
      <div className="title">Panel de administración</div>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        {user && <div className="muted">Conectado: <strong>{user.usuario}</strong>{user.user_id!=null ? ` (id ${user.user_id})` : ''}</div>}
        <button className="btn" onClick={() => nav('/')}>Inicio</button>
        <button className="btn" onClick={() => { logout(); nav('/login', { replace:true }) }}>Cerrar sesión</button>
      </div>
    </div>
  )
}