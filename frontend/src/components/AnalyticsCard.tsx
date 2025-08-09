import React from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function AnalyticsCard({ items }: any){
  // build data by category
  const map: Record<string, number> = {}
  items.forEach((it:any)=>{
    const profit = (it.listedPrice||0) - (it.cost||0) - ((it.feesPercent||10)/100)*(it.listedPrice||0) - (it.shippingCost||0)
    map[it.category || 'Autre'] = (map[it.category||'Autre']||0) + profit
  })
  const data = Object.keys(map).map(k=>({ category:k, profit: Math.round(map[k]*100)/100 }))
  return (
    <div className="bg-white p-4 rounded-2xl shadow mt-4">
      <h3 className="font-semibold mb-2">Profit par catégorie</h3>
      <div style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer>
          <BarChart data={data}><XAxis dataKey="category"/><YAxis/><Tooltip/><Bar dataKey="profit"/></BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
