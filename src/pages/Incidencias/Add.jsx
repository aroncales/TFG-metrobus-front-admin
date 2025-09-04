import React, { useState } from 'react'
import { createIncidencia } from '../../api/client.js'
import Topbar from '../../components/Topbar.jsx'

export default function IncidenciasAdd() {
  const [rutaId, setRutaId] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState(null)

  const onSubmit = async (e) => {
    e.preventDefault()
    setMsg(null); setLoading(true)
    try {
      const ruta_id = Number(rutaId)
      if (!ruta_id) throw new Error('Ruta ID inválido')
      await createIncidencia({ ruta_id, descripcion })
      setMsg(`Incidencia creada correctamente (ruta ${ruta_id}).`)
      setDescripcion('')
    } catch (err) {
      setMsg(`Error: ${err.message}`)
    } finally { setLoading(false) }
  }

  return (
    <div className="container">
      <Topbar />
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Añadir incidencia</h2>
        <form onSubmit={onSubmit} style={{ marginTop: 12 }}>
          <div className="row">
            <label>ID de ruta
              <input value={rutaId} onChange={e=>setRutaId(e.target.value)} placeholder="p.ej., 164" required />
            </label>
          </div>
          <div className="row">
            <label>Descripción
              <textarea rows={3} value={descripcion} onChange={e=>setDescripcion(e.target.value)} placeholder="Explica la incidencia…" required />
            </label>
          </div>
          {msg && <div className="muted">{msg}</div>}
          <div style={{ display:'flex', gap:10, justifyContent:'flex-end' }}>
            <button className="btn" type="submit" disabled={loading}>{loading ? 'Guardando…' : 'Crear'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
