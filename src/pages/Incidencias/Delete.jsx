import React, { useState } from 'react'
import { deleteIncidencia } from '../../api/client.js'
import Topbar from '../../components/Topbar.jsx'

export default function IncidenciasDelete() {
  const [incidenciaId, setIncidenciaId] = useState('')
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState(null)

  const onDelete = async (e) => {
    e.preventDefault()
    setMsg(null); setLoading(true)
    try {
      await deleteIncidencia(incidenciaId)
      setMsg(`Eliminada la incidencia ${incidenciaId}.`)
      setIncidenciaId('')
    } catch (err) {
      setMsg(`Error: ${err.message}`)
    } finally { setLoading(false) }
  }

  return (
    <div className="container">
      <Topbar />
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Eliminar incidencia</h2>
        <form onSubmit={onDelete} style={{ marginTop: 12 }}>
          <div className="row">
            <label>ID de incidencia
              <input value={incidenciaId} onChange={e=>setIncidenciaId(e.target.value)} placeholder="p.ej., 101" required />
            </label>
          </div>
          {msg && <div className="muted">{msg}</div>}
          <div style={{ display:'flex', gap:10, justifyContent:'flex-end' }}>
            <button className="btn btn-danger" type="submit" disabled={loading}>
              {loading ? 'Eliminando…' : 'Eliminar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
