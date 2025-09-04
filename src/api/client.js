const API_BASE = (import.meta.env.VITE_API_BASE ?? '')

export async function apiFetch(path, opts = {}) {
  const headers = new Headers(opts.headers || {})
  headers.set('Content-Type', 'application/json')
  const token = sessionStorage.getItem('adminToken')
  if (token) headers.set('X-Admin-Token', token)
  const res = await fetch(`${API_BASE}${path}`, { ...opts, headers })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    let message = text
    try { const j = JSON.parse(text); message = j.error || text } catch {}
    throw new Error(message || `${res.status} ${res.statusText}`)
  }
  return res.status === 204 ? null : res.json()
}

// Login: backend valida y devuelve { token: "demo-token", user_id, usuario }
export async function login(usuario, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, password })
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    let message = text
    try { const j = JSON.parse(text); message = j.error || text } catch {}
    throw new Error(message || `${res.status} ${res.statusText}`)
  }
  const data = await res.json()
  if (!data?.token) throw new Error('Login sin token')
  // Persistimos token y datos de usuario
  sessionStorage.setItem('adminToken', data.token)         // "demo-token"
  if (data.usuario) sessionStorage.setItem('adminUser', data.usuario)
  if (data.user_id != null) sessionStorage.setItem('adminUserId', String(data.user_id))
  return data
}

export function logout() {
  sessionStorage.removeItem('adminToken')
  sessionStorage.removeItem('adminUser')
  sessionStorage.removeItem('adminUserId')
}

export function isLoggedIn() {
  return !!sessionStorage.getItem('adminToken')
}

export function getUser() {
  const usuario = sessionStorage.getItem('adminUser') || null
  const idStr = sessionStorage.getItem('adminUserId')
  const user_id = idStr ? Number(idStr) : null
  if (!usuario && user_id == null) return null
  return { usuario, user_id }
}

// LISTAR
export async function listIncidencias() {
  return apiFetch('/incidencias')
}

// CREAR
export async function createIncidencia({ ruta_id, descripcion }) {
  if (!ruta_id) throw new Error('ruta_id requerido')
  if (!descripcion) throw new Error('descripcion requerida')
  return apiFetch('/incidencias', {
    method: 'POST',
    body: JSON.stringify({ ruta_id, descripcion })
  })
}

// BORRAR
export async function deleteIncidencia(id) {
  const n = Number(id)
  if (!n) throw new Error('ID inválido')
  return apiFetch(`/incidencias/${n}`, { method: 'DELETE' })
}

