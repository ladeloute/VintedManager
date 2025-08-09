import React, { useState } from 'react'
import api from '../services/api'

export default function ItemForm({ onSaved }: { onSaved?: ()=>void }){
  const [form, setForm] = useState<any>({ title:'', price:0, cost:0, feesPercent:10, shipping:0, category:'Vêtements', description:'' })
  const [loading, setLoading] = useState(false)

  async function save(e?:any){
    e?.preventDefault();
    setLoading(true);
    await api.post('/items', form);
    setLoading(false);
    setForm({ title:'', price:0, cost:0, feesPercent:10, shipping:0, category:'Vêtements', description:'' })
    onSaved?.()
  }

  async function genAI(){
    const prompt = `Ecris un titre court et une description persuasive 2 lignes pour: ${form.title} ${form.category} prix ${form.price}€`;
    const r = await api.post('/gemini/generate', { prompt });
    // naive parse, adapt based on backend
    const text = JSON.stringify(r.data.result).slice(0,1000)
    setForm((f:any)=>({ ...f, description: text }))
  }

  return (
    <form onSubmit={save} className="bg-white p-4 rounded-2xl shadow">
      <input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} placeholder="Titre" className="w-full p-2 border rounded mb-2" />
      <div className="grid grid-cols-2 gap-2">
        <input value={form.price} onChange={e=>setForm({...form, price:parseFloat(e.target.value||0)})} placeholder="Prix" className="p-2 border rounded" />
        <input value={form.cost} onChange={e=>setForm({...form, cost:parseFloat(e.target.value||0)})} placeholder="Coût" className="p-2 border rounded" />
      </div>
      <textarea value={form.description} onChange={e=>setForm({...form, description:e.target.value})} className="w-full p-2 border rounded mt-2" />
      <div className="flex gap-2 mt-2">
        <button type="button" onClick={genAI} className="px-3 py-2 bg-yellow-100 rounded">Générer (AI)</button>
        <button type="submit" className="ml-auto px-3 py-2 bg-indigo-600 text-white rounded">Sauvegarder</button>
      </div>
    </form>
