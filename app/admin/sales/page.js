'use client'

import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'

export default function AdminSales() {
  const [stats, setStats] = useState(null)
  const [chart, setChart] = useState([])
  const [transactions, setTransactions] = useState([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)

  useEffect(() => {
    fetch('/api/square/sales?type=stats').then(r => r.json()).then(setStats)
    fetch('/api/square/sales?type=chart&days=30').then(r => r.json()).then(setChart)
    loadTransactions(1)
  }, [])

  function loadTransactions(p) {
    fetch(`/api/square/sales?type=transactions&page=${p}`).then(r => r.json()).then(data => {
      setTransactions(data.transactions)
      setHasMore(data.hasMore)
      setPage(p)
    })
  }

  const fmt = (n) => '$' + (n || 0).toLocaleString()
  const maxRevenue = chart.length > 0 ? Math.max(...chart.map(d => d.revenue)) : 1

  return (
    <div>
      <h1 className="text-3xl font-serif font-bold text-text mb-8">Sales & Revenue</h1>

      {/* Stats Row */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <Card className="bg-surface border-border p-6">
            <p className="text-text/50 text-sm mb-2">Today&apos;s Revenue</p>
            <p className="text-3xl font-serif text-text">{fmt(stats.today.revenue)}</p>
            <p className="text-xs text-text/40 mt-1">{stats.today.transactionCount} transactions</p>
          </Card>
          <Card className="bg-surface border-border p-6">
            <p className="text-text/50 text-sm mb-2">This Week</p>
            <p className="text-3xl font-serif text-text">{fmt(stats.week.revenue)}</p>
          </Card>
          <Card className="bg-surface border-border p-6">
            <p className="text-text/50 text-sm mb-2">This Month</p>
            <p className="text-3xl font-serif text-text">{fmt(stats.month.revenue)}</p>
          </Card>
          <Card className="bg-surface border-border p-6">
            <p className="text-text/50 text-sm mb-2">Avg Transaction</p>
            <p className="text-3xl font-serif text-text">{fmt(stats.month.avgTransaction)}</p>
          </Card>
        </div>
      )}

      {/* Revenue Chart */}
      <Card className="bg-surface border-border p-6 mb-10">
        <h2 className="text-xl font-serif text-text mb-6">30-Day Revenue</h2>
        <div className="flex items-end gap-1 h-48">
          {chart.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center group relative">
              <div
                className="w-full bg-accent/70 hover:bg-accent rounded-t transition-colors"
                style={{ height: `${(d.revenue / maxRevenue) * 100}%`, minHeight: 2 }}
              />
              <div className="absolute bottom-full mb-2 hidden group-hover:block bg-primary border border-border rounded px-2 py-1 text-xs text-text whitespace-nowrap z-10">
                {d.date}: {fmt(d.revenue)}
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-xs text-text/40">
          <span>{chart[0]?.date}</span>
          <span>{chart[chart.length - 1]?.date}</span>
        </div>
      </Card>

      {/* Transactions Table */}
      <Card className="bg-surface border-border p-0 overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-serif text-text">Recent Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary text-text/60 text-sm">
                <th className="p-4 font-medium">Time</th>
                <th className="p-4 font-medium">Items</th>
                <th className="p-4 font-medium">Payment</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {transactions.map(t => (
                <tr key={t.id} className="hover:bg-secondary/50 transition-colors">
                  <td className="p-4 text-text">{t.time}</td>
                  <td className="p-4 text-text/80 text-sm">
                    {t.items.map((item, i) => (
                      <span key={i}>{i > 0 ? ', ' : ''}{item.quantity}x {item.name}</span>
                    ))}
                  </td>
                  <td className="p-4 text-text/80">{t.paymentMethod}</td>
                  <td className="p-4 text-text font-medium">{fmt(t.amount)}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs ${t.status === 'Completed' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-border flex justify-between items-center">
          <button onClick={() => loadTransactions(page - 1)} disabled={page <= 1} className="text-sm text-accent disabled:text-text/30">
            Previous
          </button>
          <span className="text-sm text-text/50">Page {page}</span>
          <button onClick={() => loadTransactions(page + 1)} disabled={!hasMore} className="text-sm text-accent disabled:text-text/30">
            Next
          </button>
        </div>
      </Card>
    </div>
  )
}
