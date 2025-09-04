import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'

export default function Login() {
  const nav = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ usuario: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null); setLoading(true)
    try {
      await login(form.usuario.trim(), form.password)
      nav('/', { replace: true })
    } catch (err) {
      setError(err?.message || 'Error de autenticación')
    } finally { setLoading(false) }
  }

  return (
    <div className="container" style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div className="card" style={{ maxWidth: 520 }}>
        <h1 style={{ marginTop: 0, marginBottom: 10 }}>Acceso administrador</h1>
        <p className="muted" style={{ marginTop: 0 }}>Introduce tus credenciales</p>
        <form onSubmit={onSubmit} aria-label="Formulario de acceso">
          <div className="row">
            <label>Usuario
              <input autoFocus value={form.usuario} onChange={e => setForm(f => ({ ...f, usuario: e.target.value }))} required />
            </label>
          </div>
          <div className="row">
            <label>Contraseña
              <input type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
            </label>
          </div>
          {error && <div className="muted" role="alert" style={{ color:'#ffadad' }}>{error}</div>}
          <div style={{ display:'flex', gap:10, justifyContent:'flex-end' }}>
            <button className="btn" type="submit" disabled={loading}>{loading ? 'Entrando…' : 'Entrar'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
