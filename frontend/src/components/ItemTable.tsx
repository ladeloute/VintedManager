import React from 'react'
import api from '../services/api'

export default function ItemTable({ items, onRefresh }: any){
  async function del(id:string){
    if(!confirm('Supprimer ?')) return;
    await api.delete(`/items/${id}`)
    onRefresh?.()
  }
  return (
    <div className="bg-white p-4 rounded-2xl shadow">
      <table className="w-full text-sm">
        <thead><tr><th>Titre</th><th>Prix</th><th>Coût</th><th>Actions</th></tr></thead>
        <tbody>
          {items.map((it:any)=> (
            <tr key={it.id} className="border-t"><td>{it.title}</td><td>{it.listedPrice}</td><td>{it.cost}</td><td><button onClick={()=>del(it.id)} className="text-red-600">Suppr</button></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
