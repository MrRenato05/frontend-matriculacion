import React, { useState, useEffect } from 'react'

const ESTADOS = [
  { value: 'PENDIENTE', label: 'Pendiente' },
  { value: 'APROBADA', label: 'Aprobada' },
  { value: 'RECHAZADA', label: 'Rechazada' },
]

export default function MatriculacionForm({ onSubmit, defaultValue, loading }) {
  const [data, setData] = useState({
    estudiante: '',
    codigo_estudiante: '',
    cedula: '',
    email: '',
    carrera: '',
    semestre: '',
    año_academico: '',
    estado: 'PENDIENTE',
    pagado: false,
  })

  useEffect(() => { if (defaultValue) setData(defaultValue) }, [defaultValue])

  const handle = (e) => {
    const { name, value, type, checked } = e.target
    if (name === 'semestre' || name === 'año_academico') {
      setData(p => ({ ...p, [name]: value === '' ? '' : Number(value) })); return
    }
    setData(p => ({ ...p, [name]: type === 'checkbox' ? checked : value }))
  }

  const submit = (e) => { e.preventDefault(); onSubmit?.(data) }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Estudiante</label>
        <input className="input" name="estudiante" value={data.estudiante} onChange={handle} required />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Código Estudiante</label>
          <input className="input" name="codigo_estudiante" value={data.codigo_estudiante} onChange={handle} required />
        </div>
        <div>
          <label className="block text-sm font-medium">Cédula</label>
          <input className="input" name="cedula" value={data.cedula} onChange={handle} required />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input type="email" className="input" name="email" value={data.email} onChange={handle} required />
        </div>
        <div>
          <label className="block text-sm font-medium">Carrera</label>
          <input className="input" name="carrera" value={data.carrera} onChange={handle} required />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium">Semestre</label>
          <input type="number" className="input" name="semestre" value={data.semestre} onChange={handle} required />
        </div>
        <div>
          <label className="block text-sm font-medium">Año Académico</label>
          <input type="number" className="input" name="año_academico" value={data.año_academico} onChange={handle} required />
        </div>
        <div>
          <label className="block text-sm font-medium">Estado</label>
          <select className="select" name="estado" value={data.estado} onChange={handle}>
            {ESTADOS.map(e => (<option key={e.value} value={e.value}>{e.label}</option>))}
          </select>
        </div>
      </div>

      <label className="inline-flex items-center gap-2">
        <input type="checkbox" name="pagado" checked={!!data.pagado} onChange={handle} />
        <span>Pagado</span>
      </label>

      <button disabled={loading} className="btn btn-primary w-full">
        {loading ? 'Guardando...' : 'Guardar'}
      </button>
    </form>
  )
}
