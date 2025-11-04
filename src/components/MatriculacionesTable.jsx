import React from 'react'

export default function MatriculacionesTable({ items, onEdit, onDelete, onPdf }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-emerald-200 dark:border-neutral-700">
      <table className="min-w-full divide-y divide-emerald-200 dark:divide-neutral-700">
        <thead className="bg-gradient-to-r from-emerald-100 to-emerald-50 dark:from-neutral-800 dark:to-neutral-800 text-neutral-700 dark:text-neutral-200 uppercase text-xs font-semibold tracking-wider">
          <tr className="text-left">
            <th className="px-4 py-3">Estudiante</th>
            <th className="px-4 py-3">Código</th>
            <th className="px-4 py-3">Cédula</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Carrera</th>
            <th className="px-4 py-3">Semestre</th>
            <th className="px-4 py-3">Año</th>
            <th className="px-4 py-3">Estado</th>
            <th className="px-4 py-3">Pagado</th>
            <th className="px-4 py-3">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-emerald-200 dark:divide-neutral-700">
          {(!items || items.length === 0) && (
            <tr><td colSpan={10} className="px-4 py-6 text-center text-sm">Sin registros</td></tr>
          )}
          {items?.map((m) => (
            <tr key={m.id} className="text-sm hover:bg-emerald-50 dark:hover:bg-neutral-800 transition-colors">
              <td className="px-4 py-2">{m.estudiante}</td>
              <td className="px-4 py-2">{m.codigo_estudiante}</td>
              <td className="px-4 py-2">{m.cedula}</td>
              <td className="px-4 py-2">{m.email}</td>
              <td className="px-4 py-2">{m.carrera}</td>
              <td className="px-4 py-2">{m.semestre}</td>
              <td className="px-4 py-2">{m['año_academico'] ?? m.anio_academico}</td>
              <td className="px-4 py-2"><span className="badge">{m.estado}</span></td>
              <td className="px-4 py-2">{m.pagado ? 'Sí' : 'No'}</td>
              <td className="px-4 py-2 space-x-2">
                <button onClick={()=>onEdit(m)} className="btn btn-ghost rounded-xl">Editar</button>
                <button onClick={()=>onPdf(m)} className="btn btn-ghost rounded-xl">📄 PDF</button>
                <button onClick={()=>onDelete(m)} className="btn bg-emerald-700 text-white hover:bg-emerald-800 rounded-xl">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
