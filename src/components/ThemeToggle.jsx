import React, { useEffect, useState } from 'react'
export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    if (dark) { document.documentElement.classList.add('dark'); localStorage.setItem('theme','dark') }
    else { document.documentElement.classList.remove('dark'); localStorage.setItem('theme','light') }
  }, [dark])
  return (
    <button onClick={()=>setDark(d=>!d)} className="btn btn-ghost rounded-xl flex items-center gap-2" title={dark?'Modo claro':'Modo oscuro'}>
      {dark ? '🌙' : '🌞'} <span className="text-sm">{dark ? 'Oscuro' : 'Claro'}</span>
    </button>
  )
}
