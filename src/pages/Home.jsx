import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Topbar from '../components/Topbar.jsx'
import { listIncidencias } from '../api/client.js'

export default function Home() {
  const nav = useNavigate()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [q, setQ] = useState('')

  const load = async () => {
    setLoading(true); setError(null)
    try {
      const data = await listIncidencias()
      setRows(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err?.message || 'Error cargando incidencias')
    } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return rows
    return rows.filter(r =>
      String(r.id).includes(term) ||
      String(r.ruta_id).includes(term) ||
      (r.linea || '').toLowerCase().includes(term) ||
      (r.descripcion || '').toLowerCase().includes(term)
    )
  }, [rows, q])

  return (
    <div className="container">
      <Topbar />

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Acciones rápidas</h2>
        <div className="grid2" style={{ marginTop: 16 }}>
          <button className="btn" onClick={() => nav('/incidencias/add')}>Añadir incidencia</button>
          <button className="btn btn-danger" onClick={() => nav('/incidencias/delete')}>Eliminar incidencia</button>
        </div>
        <p className="muted" style={{ marginTop:16 }}>Orientado a escritorio.</p>
      </div>

      <div style={{ height:16 }} />

      <div className="card">
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12 }}>
          <h2 style={{ margin:0 }}>Incidencias recientes</h2>
          <div style={{ display:'flex', gap:8 }}>
            <input placeholder="Buscar (id, ruta, línea, texto)..." value={q} onChange={e=>setQ(e.target.value)} />
            <button className="btn" onClick={load} disabled={loading}>{loading ? 'Actualizando…' : 'Refrescar'}</button>
          </div>
        </div>

        {error && <div className="muted" style={{ color:'#ffadad', marginTop:12 }}>{error}</div>}

        <div style={{ overflowX:'auto', marginTop:12 }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>Ruta</th>
                <th style={th}>Línea</th>
                <th style={th}>Descripción</th>
                <th style={th}>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td style={td}>{r.id}</td>
                  <td style={td}>{r.ruta_id}</td>
                  <td style={td}>{r.linea}</td>
                  <td style={td}>{r.descripcion}</td>
                  <td style={td}>{formatDate(r.fecha)}</td>
                </tr>
              ))}
              {!loading && filtered.length === 0 && (
                <tr><td colSpan={5} style={{...td, textAlign:'center', color:'#b8c3d9'}}>Sin resultados</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="muted" style={{ marginTop:8 }}>Mostrando {filtered.length} de {rows.length} incidencias.</p>
      </div>
    </div>
  )
}

const th = { textAlign:'left', padding:'10px 8px', borderBottom:'1px solid #1f2b45', position:'sticky', top:0 }
const td = { padding:'10px 8px', borderBottom:'1px solid #1f2b45', verticalAlign:'top' }

function formatDate(s) {
  if (!s) return ''
  const d = new Date(s)
  if (isNaN(d)) return s
  return d.toLocaleString()
}
