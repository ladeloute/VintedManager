import React, { useEffect, useState } from 'react'
import Dashboard from './pages/Dashboard'
import Settings from './pages/Settings'

export default function App(){
  const [page, setPage] = useState<'dash'|'settings'>('dash')
  return (
    <div className="min-h-screen bg-gradient-to-tr from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-extrabold">Vinted Manager</h1>
          <nav className="flex gap-2">
            <button onClick={()=>setPage('dash')} className="px-3 py-2 bg-white rounded">Dashboard</button>
            <button onClick={()=>setPage('settings')} className="px-3 py-2 bg-white rounded">Settings</button>
          </nav>
        </header>
        {page === 'dash' ? <Dashboard/> : <Settings/>}
      </div>
    </div>
  )
}
