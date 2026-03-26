'use client'

import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import { getBookings } from '@/lib/api'

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([])
  const [squareStats, setSquareStats] = useState(null)
  const [staffOnClock, setStaffOnClock] = useState(0)
  const [lowStockCount, setLowStockCount] = useState(0)

  useEffect(() => {
    async function load() {
      const data = await getBookings()
      setBookings(data)
    }
    load()

    // Square data
    fetch('/api/square/sales?type=stats').then(r => r.json()).then(setSquareStats)
    fetch('/api/square/staff').then(r => r.json()).then(staff => {
      setStaffOnClock(staff.filter(s => s.status === 'Clocked In').length)
    })
    fetch('/api/square/inventory?type=lowstock').then(r => r.json()).then(items => {
      setLowStockCount(items.length)
    })
  }, [])

  const fmt = (n) => '$' + (n || 0).toLocaleString()

  return (
    <div>
      <h1 className="text-3xl font-serif font-bold text-text mb-8">Overview</h1>

      {/* Existing Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card className="bg-surface border-border p-6">
          <p className="text-text/50 text-sm mb-2">Total Revenue (MTD)</p>
          <p className="text-3xl font-serif text-text">{squareStats ? fmt(squareStats.month.revenue) : '$—'}</p>
        </Card>
        <Card className="bg-surface border-border p-6">
          <p className="text-text/50 text-sm mb-2">Tickets Sold</p>
          <p className="text-3xl font-serif text-text">{squareStats ? squareStats.month.transactionCount : '—'}</p>
        </Card>
        <Card className="bg-surface border-border p-6">
          <p className="text-text/50 text-sm mb-2">VIP Inquiries</p>
          <p className="text-3xl font-serif text-text">{bookings.length}</p>
        </Card>
        <Card className="bg-surface border-border p-6">
          <p className="text-text/50 text-sm mb-2">Avg Transaction</p>
          <p className="text-3xl font-serif text-text">{squareStats ? fmt(squareStats.month.avgTransaction) : '$—'}</p>
        </Card>
      </div>

      {/* Square Summary Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <Card className="bg-surface border-border p-6">
          <p className="text-text/50 text-sm mb-2">Today&apos;s POS Revenue</p>
          <p className="text-3xl font-serif text-accent">{squareStats ? fmt(squareStats.today.revenue) : '$—'}</p>
        </Card>
        <Card className="bg-surface border-border p-6">
          <p className="text-text/50 text-sm mb-2">Staff On Clock</p>
          <p className="text-3xl font-serif text-text">{staffOnClock}</p>
        </Card>
        <Card className="bg-surface border-border p-6">
          <p className="text-text/50 text-sm mb-2">Low Stock Alerts</p>
          <p className={`text-3xl font-serif ${lowStockCount > 0 ? 'text-red-400' : 'text-green-400'}`}>{lowStockCount}</p>
        </Card>
        <Card className="bg-surface border-border p-6">
          <p className="text-text/50 text-sm mb-2">Today&apos;s Transactions</p>
          <p className="text-3xl font-serif text-text">{squareStats ? squareStats.today.transactionCount : '—'}</p>
        </Card>
      </div>

      {/* Recent Inquiries */}
      <Card className="bg-surface border-border p-0 overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-serif text-text">Recent VIP & Booking Inquiries</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary text-text/60 text-sm">
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Type</th>
                <th className="p-4 font-medium">Date Requested</th>
                <th className="p-4 font-medium">Guests</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {bookings.map(b => (
                <tr key={b.id} className="hover:bg-secondary/50 transition-colors">
                  <td className="p-4 text-text">{b.name} <br/><span className="text-xs text-text/50">{b.email}</span></td>
                  <td className="p-4 text-text">{b.type}</td>
                  <td className="p-4 text-text">{b.date}</td>
                  <td className="p-4 text-text">{b.guests}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs ${b.status === 'New' ? 'bg-accent/20 text-accent' : 'bg-green-500/20 text-green-400'}`}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-text/50">No inquiries yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
