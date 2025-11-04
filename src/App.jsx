import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import Swal from 'sweetalert2'
import * as XLSX from 'xlsx'

import { Matriculaciones, BASE_URL } from './api'
import MatriculacionForm from './components/MatriculacionForm'
import MatriculacionesTable from './components/MatriculacionesTable'
import Dashboard from './components/Dashboard'
import ThemeToggle from './components/ThemeToggle'
import { generarComprobantePDF } from './pdf'
import logo from './assets/logo.svg'

export default function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(null)
  const [q, setQ] = useState('')
  const [tab, setTab] = useState('form')

  const load = async () => {
    setLoading(true)
    try {
      const data = await Matriculaciones.list()
      setItems(Array.isArray(data) ? data : (data.results || []))
    } catch (e) {
      console.error('No se pudo cargar la lista:', e.response?.data || e.message)
      toast.error('No se pudo cargar la lista. Verifica CORS/URL del backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const save = async (payload) => {
    setLoading(true)
    try {
      if (editing?.id) {
        await Matriculaciones.update(editing.id, payload)
        toast.success('Matrícula actualizada')
      } else {
        await Matriculaciones.create(payload)
        toast.success('Matrícula creada')
      }
      setEditing(null)
      await load()
      setTab('list')
    } catch (error) {
      console.error('⚠️ Error del backend:', error.response?.data || error.message)
      toast.error('Error al guardar. Revisá la consola para ver qué campo falla.')
    } finally {
      setLoading(false)
    }
  }

  const onDelete = async (m) => {
    const res = await Swal.fire({
      title: `¿Eliminar matrícula de ${m.estudiante}?`,
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#065f46',
    })
    if (!res.isConfirmed) return
    try {
      await Matriculaciones.remove(m.id)
      toast.success('Registro eliminado')
      await load()
    } catch (error) {
      console.error('No se pudo eliminar:', error.response?.data || error.message)
      toast.error('No se pudo eliminar')
    }
  }

  const onExport = () => {
    const ws = XLSX.utils.json_to_sheet(items)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Matriculas')
    XLSX.writeFile(wb, 'matriculas.xlsx')
  }

  const refTicket = useRef()
  const onPdf = async (m) => {
    const node = refTicket.current
    if (!node) return
    node.querySelector('#v-estudiante').textContent = m.estudiante
    node.querySelector('#v-carrera').textContent = m.carrera
    node.querySelector('#v-codigo').textContent = m.codigo_estudiante
    node.querySelector('#v-cedula').textContent = m.cedula
    node.querySelector('#v-email').textContent = m.email
    node.querySelector('#v-semestre').textContent = m.semestre
    node.querySelector('#v-anio').textContent = m['año_academico'] ?? m.anio_academico
    node.querySelector('#v-estado').textContent = m.estado
    node.querySelector('#v-pagado').textContent = m.pagado ? 'Sí' : 'No'
    const fecha = new Date().toLocaleString()
    node.querySelector('#v-fecha').textContent = fecha
    await generarComprobantePDF(node, `comprobante_${m.codigo_estudiante || m.id}.pdf`)
  }

  const filtered = useMemo(() => {
    const t = q.toLowerCase()
    return items.filter((m) => !t || Object.values(m).join(' ').toLowerCase().includes(t))
  }, [items, q])

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="container py-8">
      <header className="header mb-8 text-center">
        <img src={logo} alt="Universidad GR" className="h-14 w-auto mx-auto mb-2" />
        <h1 className="text-3xl font-extrabold text-emerald-700 tracking-tight">Universidad GR</h1>
        <p className="subtitle">Sistema de Gestión de Matrículas</p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <nav className="flex gap-2">
            <button onClick={()=>setTab('form')} className={`btn btn-ghost rounded-xl ${tab==='form'?'bg-emerald-100 dark:bg-neutral-700':''}`}>Formulario</button>
            <button onClick={()=>setTab('list')} className={`btn btn-ghost rounded-xl ${tab==='list'?'bg-emerald-100 dark:bg-neutral-700':''}`}>Listado</button>
            <button onClick={()=>setTab('dashboard')} className={`btn btn-ghost rounded-xl ${tab==='dashboard'?'bg-emerald-100 dark:bg-neutral-700':''}`}>Dashboard</button>
          </nav>
          <button onClick={load} className="btn btn-primary rounded-xl">🔄 Recargar</button>
          <button onClick={onExport} className="btn btn-ghost rounded-xl">⬇️ Exportar</button>
          <ThemeToggle />
        </div>

        <p className="text-neutral-600 dark:text-neutral-300 text-xs mt-3">
          API: <code className="bg-emerald-100 dark:bg-neutral-700 px-2 py-0.5 rounded">{BASE_URL}/matriculaciones/</code>
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        {(tab==='form') && (
          <section className="card md:col-span-2">
            <h2 className="text-xl font-semibold mb-4 text-neutral-800 dark:text-neutral-100">{editing ? 'Editar matrícula' : 'Nueva matrícula'}</h2>
            <MatriculacionForm onSubmit={save} defaultValue={editing} loading={loading} />
            {editing && <div className="text-right mt-3"><button className="text-sm underline" onClick={()=>setEditing(null)}>Cancelar edición</button></div>}
          </section>
        )}

        {(tab==='list') && (
          <section className="card md:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-neutral-800 dark:text-neutral-100">Registros</h2>
              <div className="flex items-center gap-2">
                <input className="input max-w-xs" placeholder="Buscar..." value={q} onChange={e=>setQ(e.target.value)} />
              </div>
            </div>
            <MatriculacionesTable items={filtered} onEdit={setEditing} onDelete={onDelete} onPdf={onPdf} />
          </section>
        )}

        {(tab==='dashboard') && (
          <section className="md:col-span-2">
            <Dashboard items={items} />
          </section>
        )}
      </div>

      {/* hidden ticket for PDF capture */}
      <div className="p-6" style={{ position: 'absolute', left: -99999, top: -99999 }}>
        <div ref={refTicket} className="w-[794px] bg-white text-neutral-900 rounded-2xl border border-emerald-200 p-6">
          <div className="flex flex-col items-center gap-2 mb-4">
            <img src={logo} alt="Universidad GR" style={{ height: 56 }} />
            <h3 className="text-2xl font-bold text-emerald-700">Universidad GR — Comprobante de Matrícula</h3>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div><strong>Estudiante:</strong> <span id="v-estudiante" /></div>
            <div><strong>Carrera:</strong> <span id="v-carrera" /></div>
            <div><strong>Código:</strong> <span id="v-codigo" /></div>
            <div><strong>Cédula:</strong> <span id="v-cedula" /></div>
            <div><strong>Email:</strong> <span id="v-email" /></div>
            <div><strong>Semestre:</strong> <span id="v-semestre" /></div>
            <div><strong>Año Académico:</strong> <span id="v-anio" /></div>
            <div><strong>Estado:</strong> <span id="v-estado" /></div>
            <div><strong>Pagado:</strong> <span id="v-pagado" /></div>
            <div><strong>Fecha:</strong> <span id="v-fecha" /></div>
          </div>
          <p className="mt-6 text-xs text-neutral-600 text-center">© Universidad GR – Sistema de Gestión de Matrículas 2025</p>
        </div>
      </div>

      {loading && <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50"><div className="card">Procesando...</div></div>}
    </motion.div>
  )
}
