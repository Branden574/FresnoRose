'use client'

import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { getEvents } from '@/lib/api'

export default function AdminEvents() {
  const [events, setEvents] = useState([])

  useEffect(() => {
    async function load() {
      const data = await getEvents()
      setEvents(data)
    }
    load()
  }, [])

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-serif font-bold text-text">Manage Events</h1>
        <Button>+ Create Event</Button>
      </div>

      <Card className="bg-surface border-border p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary text-text/60 text-sm">
                <th className="p-4 font-medium">Event</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Price</th>
                <th className="p-4 font-medium">Sales</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {events.map(e => (
                <tr key={e.id} className="hover:bg-secondary/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded overflow-hidden bg-secondary">
                        <img src={e.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <span className="text-text font-medium">{e.title}</span>
                    </div>
                  </td>
                  <td className="p-4 text-text/80">{new Date(e.date).toLocaleDateString()}</td>
                  <td className="p-4 text-text/80">${e.price}</td>
                  <td className="p-4 text-text/80">
                    <div className="w-full bg-secondary rounded-full h-2 mb-1 max-w-[100px]">
                      <div className="bg-accent h-2 rounded-full" style={{ width: `${(e.sold/e.capacity)*100}%` }}></div>
                    </div>
                    <span className="text-xs">{e.sold} / {e.capacity}</span>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-1 rounded text-xs bg-green-500/20 text-green-400">Published</span>
                  </td>
                  <td className="p-4 text-right">
                    <Button variant="outline" size="sm">Edit</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}