'use client'

import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

const categories = ['All', 'Spirits', 'Champagne', 'Beer', 'Wine', 'Mixers', 'Food']

export default function AdminInventory() {
  const [items, setItems] = useState([])
  const [lowStock, setLowStock] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [restockModal, setRestockModal] = useState(null)
  const [restockQty, setRestockQty] = useState('')
  const [form, setForm] = useState({ name: '', category: 'Spirits', sellPrice: '', costPrice: '', stock: '', reorderPoint: '', supplier: '' })

  useEffect(() => { loadData() }, [activeCategory])

  function loadData() {
    const catParam = activeCategory !== 'All' ? `?category=${activeCategory}` : ''
    fetch(`/api/square/inventory${catParam}`).then(r => r.json()).then(setItems)
    fetch('/api/square/inventory?type=lowstock').then(r => r.json()).then(setLowStock)
  }

  function openAdd() {
    setEditingItem(null)
    setForm({ name: '', category: 'Spirits', sellPrice: '', costPrice: '', stock: '', reorderPoint: '', supplier: '' })
    setShowModal(true)
  }

  function openEdit(item) {
    setEditingItem(item)
    setForm({ name: item.name, category: item.category, sellPrice: item.sellPrice, costPrice: item.costPrice, stock: item.stock, reorderPoint: item.reorderPoint, supplier: item.supplier })
    setShowModal(true)
  }

  async function handleSave() {
    const data = { ...form, sellPrice: parseFloat(form.sellPrice), costPrice: parseFloat(form.costPrice), stock: parseInt(form.stock), reorderPoint: parseInt(form.reorderPoint) }
    if (editingItem) {
      await fetch('/api/square/inventory', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: editingItem.id, ...data }) })
    } else {
      await fetch('/api/square/inventory', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    }
    setShowModal(false)
    loadData()
  }

  async function handleRestock() {
    await fetch('/api/square/inventory/restock', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: restockModal.id, quantity: parseInt(restockQty) }) })
    setRestockModal(null)
    setRestockQty('')
    loadData()
  }

  async function handleRemove(id) {
    if (!confirm('Remove this item?')) return
    await fetch('/api/square/inventory', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    loadData()
  }

  const fmt = (n) => '$' + (n || 0).toFixed(2)
  const statusColor = { OK: 'bg-green-500/20 text-green-400', Low: 'bg-yellow-500/20 text-yellow-400', Out: 'bg-red-500/20 text-red-400' }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-serif font-bold text-text">Menu & Inventory</h1>
        <Button onClick={openAdd}>+ Add Item</Button>
      </div>

      {/* Low Stock Alerts */}
      {lowStock.length > 0 && (
        <Card className="bg-red-500/10 border-red-500/30 p-4 mb-8">
          <p className="text-red-400 font-medium mb-2">Low Stock Alerts ({lowStock.length} items)</p>
          <div className="flex flex-wrap gap-3">
            {lowStock.map(item => (
              <span key={item.id} className="text-sm text-text/80 bg-red-500/10 px-3 py-1 rounded-full">
                {item.name}: {item.stock} left (min: {item.reorderPoint})
              </span>
            ))}
          </div>
        </Card>
      )}

      {/* Category Tabs */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${activeCategory === cat ? 'bg-accent text-primary' : 'bg-secondary text-text/60 hover:text-text'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Inventory Table */}
      <Card className="bg-surface border-border p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary text-text/60 text-sm">
                <th className="p-4 font-medium">Item</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Sell Price</th>
                <th className="p-4 font-medium">Cost</th>
                <th className="p-4 font-medium">Margin</th>
                <th className="p-4 font-medium">Stock</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {items.map(item => (
                <tr key={item.id} className="hover:bg-secondary/50 transition-colors">
                  <td className="p-4 text-text font-medium">{item.name}</td>
                  <td className="p-4 text-text/80">{item.category}</td>
                  <td className="p-4 text-text/80">{fmt(item.sellPrice)}</td>
                  <td className="p-4 text-text/80">{fmt(item.costPrice)}</td>
                  <td className="p-4 text-accent">{item.margin}%</td>
                  <td className="p-4 text-text/80">{item.stock}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs ${statusColor[item.status] || ''}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => { setRestockModal(item); setRestockQty('') }} className="text-xs text-accent hover:underline">Restock</button>
                    <button onClick={() => openEdit(item)} className="text-xs text-text/60 hover:text-text">Edit</button>
                    <button onClick={() => handleRemove(item.id)} className="text-xs text-red-400 hover:text-red-300">Remove</button>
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
            <h3 className="text-xl font-serif text-text mb-6">{editingItem ? 'Edit Item' : 'Add Item'}</h3>
            <div className="space-y-4">
              <input className="w-full bg-secondary border border-border rounded px-4 py-2 text-text" placeholder="Item Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              <select className="w-full bg-secondary border border-border rounded px-4 py-2 text-text" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <div className="grid grid-cols-2 gap-4">
                <input className="bg-secondary border border-border rounded px-4 py-2 text-text" placeholder="Sell Price" type="number" step="0.01" value={form.sellPrice} onChange={e => setForm({ ...form, sellPrice: e.target.value })} />
                <input className="bg-secondary border border-border rounded px-4 py-2 text-text" placeholder="Cost Price" type="number" step="0.01" value={form.costPrice} onChange={e => setForm({ ...form, costPrice: e.target.value })} />
              </div>
              {form.sellPrice && form.costPrice && (
                <p className="text-sm text-accent">Margin: {Math.round(((form.sellPrice - form.costPrice) / form.sellPrice) * 100)}%</p>
              )}
              <div className="grid grid-cols-2 gap-4">
                <input className="bg-secondary border border-border rounded px-4 py-2 text-text" placeholder="Stock Qty" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
                <input className="bg-secondary border border-border rounded px-4 py-2 text-text" placeholder="Reorder Point" type="number" value={form.reorderPoint} onChange={e => setForm({ ...form, reorderPoint: e.target.value })} />
              </div>
              <input className="w-full bg-secondary border border-border rounded px-4 py-2 text-text" placeholder="Supplier" value={form.supplier} onChange={e => setForm({ ...form, supplier: e.target.value })} />
            </div>
            <div className="flex gap-4 mt-6">
              <Button onClick={handleSave} className="flex-1">Save</Button>
              <Button variant="outline" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            </div>
          </div>
        </div>
      )}

      {/* Restock Modal */}
      {restockModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setRestockModal(null)}>
          <div className="bg-surface border border-border rounded-lg p-8 w-full max-w-sm" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-serif text-text mb-2">Restock {restockModal.name}</h3>
            <p className="text-sm text-text/50 mb-6">Current stock: {restockModal.stock}</p>
            <input className="w-full bg-secondary border border-border rounded px-4 py-2 text-text mb-4" placeholder="Quantity to add" type="number" value={restockQty} onChange={e => setRestockQty(e.target.value)} autoFocus />
            <div className="flex gap-4">
              <Button onClick={handleRestock} disabled={!restockQty} className="flex-1">Restock</Button>
              <Button variant="outline" onClick={() => setRestockModal(null)} className="flex-1">Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
