import React, { useMemo } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts'

const COLORS = ['#064e3b', '#065f46', '#047857', '#059669', '#10B981']

export default function Dashboard({ items = [] }) {
  const porEstado = useMemo(() => {
    const g = items.reduce((acc, it) => { acc[it.estado] = (acc[it.estado]||0)+1; return acc }, {})
    return Object.entries(g).map(([name, value]) => ({ name, value }))
  }, [items])

  const porCarrera = useMemo(() => {
    const g = items.reduce((acc, it) => { acc[it.carrera] = (acc[it.carrera]||0)+1; return acc }, {})
    return Object.entries(g).map(([name, total]) => ({ name, total }))
  }, [items])

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card">
        <h3 className="text-lg font-semibold mb-3">Matrículas por estado</h3>
        <div className="h-64">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={porEstado} dataKey="value" nameKey="name" outerRadius={100} label>
                {porEstado.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card">
        <h3 className="text-lg font-semibold mb-3">Matrículas por carrera</h3>
        <div className="h-64">
          <ResponsiveContainer>
            <BarChart data={porCarrera}>
              <XAxis dataKey="name" /><YAxis allowDecimals={false} />
              <Tooltip /><Legend />
              <Bar dataKey="total" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
