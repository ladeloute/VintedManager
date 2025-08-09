import React, { useEffect, useState } from 'react'
import ItemForm from '../components/ItemForm'
import ItemTable from '../components/ItemTable'
import AnalyticsCard from '../components/AnalyticsCard'
import api from '../services/api'

export default function Dashboard(){
  const [items, setItems] = useState<any[]>([])
  async function load(){
    const res = await api.get('/items')
    setItems(res.data)
  }
  useEffect(()=>{ load() }, [])
  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 md:col-span-5">
        <ItemForm onSaved={load} />
        <AnalyticsCard items={items} />
      </div>
      <div className="col-span-12 md:col-span-7">
        <ItemTable items={items} onRefresh={load} />
      </div>
    </div>
  )
}
