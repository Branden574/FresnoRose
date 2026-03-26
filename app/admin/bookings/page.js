'use client'

import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

export default function AdminBookings() {
  const [bookings, setBookings] = useState([])
  const [selectedBooking, setSelectedBooking] = useState(null)

  useEffect(() => {
    fetch('/api/bookings').then(r => r.json()).then(setBookings)
  }, [])

  async function updateStatus(id, status) {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b))
    setSelectedBooking(prev => prev ? { ...prev, status } : null)
  }

  const statusColor = {
    New: 'bg-accent/20 text-accent',
    Contacted: 'bg-blue-500/20 text-blue-400',
    Confirmed: 'bg-green-500/20 text-green-400',
    Declined: 'bg-red-500/20 text-red-400',
  }

  const stats = {
    total: bookings.length,
    new: bookings.filter(b => b.status === 'New').length,
    confirmed: bookings.filter(b => b.status === 'Confirmed').length,
    totalGuests: bookings.reduce((sum, b) => sum + (b.guests || 0), 0),
  }

  return (
    <div>
      <h1 className="text-3xl font-serif font-bold text-text mb-8">Bookings & VIP</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <Card className="bg-surface border-border p-6">
          <p className="text-text/50 text-sm mb-2">Total Inquiries</p>
          <p className="text-3xl font-serif text-text">{stats.total}</p>
        </Card>
        <Card className="bg-surface border-border p-6">
          <p className="text-text/50 text-sm mb-2">New / Pending</p>
          <p className="text-3xl font-serif text-accent">{stats.new}</p>
        </Card>
        <Card className="bg-surface border-border p-6">
          <p className="text-text/50 text-sm mb-2">Confirmed</p>
          <p className="text-3xl font-serif text-green-400">{stats.confirmed}</p>
        </Card>
        <Card className="bg-surface border-border p-6">
          <p className="text-text/50 text-sm mb-2">Total Guests</p>
          <p className="text-3xl font-serif text-text">{stats.totalGuests}</p>
        </Card>
      </div>

      {/* Bookings Table */}
      <Card className="bg-surface border-border p-0 overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-serif text-text">All Inquiries</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary text-text/60 text-sm">
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Type</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Guests</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {bookings.map(b => (
                <tr key={b.id} className="hover:bg-secondary/50 transition-colors">
                  <td className="p-4">
                    <div className="text-text font-medium">{b.name}</div>
                    <div className="text-xs text-text/50">{b.email}</div>
                  </td>
                  <td className="p-4 text-text/80">{b.type}</td>
                  <td className="p-4 text-text/80">{b.date}</td>
                  <td className="p-4 text-text/80">{b.guests}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs ${statusColor[b.status] || 'bg-text/10 text-text/50'}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => setSelectedBooking(b)} className="text-xs text-accent hover:underline">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr><td colSpan="6" className="p-8 text-center text-text/50">No bookings yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Detail Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setSelectedBooking(null)}>
          <div className="bg-surface border border-border rounded-lg p-8 w-full max-w-lg" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-serif text-text mb-1">{selectedBooking.name}</h3>
            <p className="text-sm text-text/50 mb-6">{selectedBooking.email} &bull; {selectedBooking.phone}</p>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-text/50">Type</span>
                <span className="text-text">{selectedBooking.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text/50">Date</span>
                <span className="text-text">{selectedBooking.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text/50">Guests</span>
                <span className="text-text">{selectedBooking.guests}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text/50">Status</span>
                <span className={`px-2 py-1 rounded text-xs ${statusColor[selectedBooking.status] || ''}`}>{selectedBooking.status}</span>
              </div>
              {selectedBooking.notes && (
                <div>
                  <span className="text-text/50 text-sm">Notes</span>
                  <p className="text-text mt-1 text-sm bg-secondary rounded p-3">{selectedBooking.notes}</p>
                </div>
              )}
            </div>

            <p className="text-text/50 text-sm mb-3">Update Status</p>
            <div className="flex gap-2 mb-6">
              {['New', 'Contacted', 'Confirmed', 'Declined'].map(s => (
                <button
                  key={s}
                  onClick={() => updateStatus(selectedBooking.id, s)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-colors ${selectedBooking.status === s ? statusColor[s] : 'bg-secondary text-text/50 hover:text-text'}`}
                >
                  {s}
                </button>
              ))}
            </div>

            <Button variant="outline" onClick={() => setSelectedBooking(null)} className="w-full">Close</Button>
          </div>
        </div>
      )}
    </div>
  )
}
