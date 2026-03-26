'use client'

import { motion } from 'framer-motion'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Link from 'next/link'

export default function CustomerDashboard() {
  // Mock customer data
  const user = { name: 'Alex Sterling', email: 'alex@example.com' }
  const tickets = [
    { id: 'TKT-8923', event: 'The Masquerade Ball', date: '2023-12-31T21:00:00', type: 'General Admission', status: 'Valid' }
  ]

  return (
    <div className="min-h-screen pt-32 pb-24 bg-background">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex justify-between items-center mb-12 border-b border-border pb-6">
          <div>
            <h1 className="text-4xl font-serif font-bold text-text mb-2">My Account</h1>
            <p className="text-text/60">Welcome back, {user.name}</p>
          </div>
          <Link href="/admin">
            <Button variant="outline" size="sm">Go to Admin (Demo)</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <h2 className="text-2xl font-serif text-text mb-4">My Tickets</h2>
            {tickets.length > 0 ? (
              tickets.map((t) => (
                <Card key={t.id} className="bg-surface border-border flex flex-col sm:flex-row gap-6 items-center">
                  <div className="w-full sm:w-32 h-32 bg-secondary rounded flex items-center justify-center p-4">
                    {/* Mock QR Code */}
                    <div className="w-full h-full border-4 border-text border-dashed flex items-center justify-center text-xs text-center text-text/40">QR CODE<br/>{t.id}</div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-text mb-1">{t.event}</h3>
                    <p className="text-accent text-sm mb-3">{new Date(t.date).toLocaleString()}</p>
                    <div className="flex gap-4 text-sm text-text/60">
                      <span>Type: {t.type}</span>
                      <span>Status: <span className="text-green-400">{t.status}</span></span>
                    </div>
                  </div>
                  <div>
                    <Button variant="outline" size="sm">Download</Button>
                  </div>
                </Card>
              ))
            ) : (
              <p className="text-text/50">No upcoming events.</p>
            )}
          </div>

          <div>
            <Card className="bg-surface border-border">
              <h3 className="text-xl font-serif text-text mb-6">Profile</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-text/50 mb-1">Name</p>
                  <p className="text-text">{user.name}</p>
                </div>
                <div>
                  <p className="text-text/50 mb-1">Email</p>
                  <p className="text-text">{user.email}</p>
                </div>
                <Button className="w-full mt-4" variant="outline">Edit Profile</Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}