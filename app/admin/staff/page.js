'use client'

import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

const roles = ['Bartender', 'Server', 'Security', 'DJ', 'Manager', 'Barback']

export default function AdminStaff() {
  const [staff, setStaff] = useState([])
  const [labor, setLabor] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [editingMember, setEditingMember] = useState(null)
  const [timecards, setTimecards] = useState(null)
  const [viewingMember, setViewingMember] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: 'Bartender', payRate: '' })

  useEffect(() => { loadData() }, [])

  function loadData() {
    fetch('/api/square/staff').then(r => r.json()).then(setStaff)
    fetch('/api/square/staff?type=labor').then(r => r.json()).then(setLabor)
  }

  function openAdd() {
    setEditingMember(null)
    setForm({ name: '', email: '', phone: '', role: 'Bartender', payRate: '' })
    setShowModal(true)
  }

  function openEdit(member) {
    setEditingMember(member)
    setForm({ name: member.name, email: member.email, phone: member.phone, role: member.role, payRate: member.payRate })
    setShowModal(true)
  }

  async function handleSave() {
    const data = { ...form, payRate: parseFloat(form.payRate) }
    if (editingMember) {
      await fetch('/api/square/staff', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: editingMember.id, ...data }) })
    } else {
      await fetch('/api/square/staff', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    }
    setShowModal(false)
    loadData()
  }

  async function handleRemove(id) {
    if (!confirm('Remove this staff member?')) return
    await fetch('/api/square/staff', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    loadData()
  }

  async function viewTimecards(member) {
    setViewingMember(member)
    const data = await fetch(`/api/square/staff?type=timecards&memberId=${member.id}`).then(r => r.json())
    setTimecards(data)
  }

  const fmt = (n) => '$' + (n || 0).toLocaleString()

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-serif font-bold text-text">Staff Management</h1>
        <Button onClick={openAdd}>+ Add Staff</Button>
      </div>

      {/* Labor Cost Summary */}
      {labor && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <Card className="bg-surface border-border p-6">
            <p className="text-text/50 text-sm mb-2">Today&apos;s Labor Cost</p>
            <p className="text-3xl font-serif text-text">{fmt(labor.total)}</p>
          </Card>
          <Card className="bg-surface border-border p-6">
            <p className="text-text/50 text-sm mb-2">Staff On Clock</p>
            <p className="text-3xl font-serif text-text">{staff.filter(s => s.status === 'Clocked In').length}</p>
          </Card>
          <Card className="bg-surface border-border p-6 md:col-span-2">
            <p className="text-text/50 text-sm mb-2">Cost by Role</p>
            <div className="flex flex-wrap gap-3 mt-1">
              {Object.entries(labor.byRole).map(([role, cost]) => (
                <span key={role} className="text-sm text-text/80">{role}: <span className="text-accent">{fmt(cost)}</span></span>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Staff Roster */}
      <Card className="bg-surface border-border p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary text-text/60 text-sm">
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Role</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Hours Today</th>
                <th className="p-4 font-medium">Pay Rate</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {staff.map(s => (
                <tr key={s.id} className="hover:bg-secondary/50 transition-colors">
                  <td className="p-4">
                    <div className="text-text font-medium">{s.name}</div>
                    <div className="text-xs text-text/50">{s.email}</div>
                  </td>
                  <td className="p-4 text-text/80">{s.role}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs ${s.status === 'Clocked In' ? 'bg-green-500/20 text-green-400' : 'bg-text/10 text-text/50'}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="p-4 text-text/80">{s.hoursToday}h</td>
                  <td className="p-4 text-text/80">${s.payRate}/hr</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => viewTimecards(s)} className="text-xs text-accent hover:underline">Timecards</button>
                    <button onClick={() => openEdit(s)} className="text-xs text-text/60 hover:text-text">Edit</button>
                    <button onClick={() => handleRemove(s.id)} className="text-xs text-red-400 hover:text-red-300">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setShowModal(false)}>
          <div className="bg-surface border border-border rounded-lg p-8 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-serif text-text mb-6">{editingMember ? 'Edit Staff Member' : 'Add Staff Member'}</h3>
            <div className="space-y-4">
              <input className="w-full bg-secondary border border-border rounded px-4 py-2 text-text" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              <input className="w-full bg-secondary border border-border rounded px-4 py-2 text-text" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              <input className="w-full bg-secondary border border-border rounded px-4 py-2 text-text" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              <select className="w-full bg-secondary border border-border rounded px-4 py-2 text-text" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                {roles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              <input className="w-full bg-secondary border border-border rounded px-4 py-2 text-text" placeholder="Pay Rate ($/hr)" type="number" value={form.payRate} onChange={e => setForm({ ...form, payRate: e.target.value })} />
            </div>
            <div className="flex gap-4 mt-6">
              <Button onClick={handleSave} className="flex-1">Save</Button>
              <Button variant="outline" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            </div>
          </div>
        </div>
      )}

      {/* Timecards Modal */}
      {timecards && viewingMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => { setTimecards(null); setViewingMember(null) }}>
          <div className="bg-surface border border-border rounded-lg p-8 w-full max-w-lg" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-serif text-text mb-2">{viewingMember.name} — Timecards</h3>
            <p className="text-sm text-text/50 mb-6">{viewingMember.role} &bull; ${viewingMember.payRate}/hr</p>
            {timecards.length === 0 ? (
              <p className="text-text/50">No timecards recorded.</p>
            ) : (
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-text/60">
                    <th className="pb-2">Date</th>
                    <th className="pb-2">In</th>
                    <th className="pb-2">Out</th>
                    <th className="pb-2">Hours</th>
                    <th className="pb-2">OT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {timecards.map((tc, i) => (
                    <tr key={i}>
                      <td className="py-2 text-text">{tc.date}</td>
                      <td className="py-2 text-text/80">{tc.clockIn}</td>
                      <td className="py-2 text-text/80">{tc.clockOut}</td>
                      <td className="py-2 text-text/80">{tc.totalHours}h</td>
                      <td className="py-2 text-accent">{tc.overtime > 0 ? `${tc.overtime}h` : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <div className="mt-6">
              <Button variant="outline" onClick={() => { setTimecards(null); setViewingMember(null) }} className="w-full">Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
