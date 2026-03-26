'use client'

import { useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

export default function AdminSettings() {
  const [venueInfo, setVenueInfo] = useState({
    name: 'The Rosè',
    address: '123 Fulton St, Fresno, CA 93721',
    phone: '(559) 555-0200',
    email: 'info@therose.com',
    hours: 'Thu–Sat: 9PM – 2AM',
    dressCode: 'Upscale cocktail attire required',
  })

  const [squareConfig, setSquareConfig] = useState({
    accessToken: '',
    locationId: '',
  })

  const [saved, setSaved] = useState(false)

  function handleSaveVenue() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const hasSquare = !!squareConfig.accessToken

  return (
    <div>
      <h1 className="text-3xl font-serif font-bold text-text mb-8">Settings</h1>

      {/* Venue Info */}
      <Card className="bg-surface border-border p-8 mb-8">
        <h2 className="text-xl font-serif text-text mb-6">Venue Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-text/50 block mb-2">Venue Name</label>
            <input className="w-full bg-secondary border border-border rounded px-4 py-2 text-text" value={venueInfo.name} onChange={e => setVenueInfo({ ...venueInfo, name: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-text/50 block mb-2">Phone</label>
            <input className="w-full bg-secondary border border-border rounded px-4 py-2 text-text" value={venueInfo.phone} onChange={e => setVenueInfo({ ...venueInfo, phone: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-text/50 block mb-2">Address</label>
            <input className="w-full bg-secondary border border-border rounded px-4 py-2 text-text" value={venueInfo.address} onChange={e => setVenueInfo({ ...venueInfo, address: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-text/50 block mb-2">Email</label>
            <input className="w-full bg-secondary border border-border rounded px-4 py-2 text-text" value={venueInfo.email} onChange={e => setVenueInfo({ ...venueInfo, email: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-text/50 block mb-2">Operating Hours</label>
            <input className="w-full bg-secondary border border-border rounded px-4 py-2 text-text" value={venueInfo.hours} onChange={e => setVenueInfo({ ...venueInfo, hours: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-text/50 block mb-2">Dress Code</label>
            <input className="w-full bg-secondary border border-border rounded px-4 py-2 text-text" value={venueInfo.dressCode} onChange={e => setVenueInfo({ ...venueInfo, dressCode: e.target.value })} />
          </div>
        </div>
        <div className="mt-6 flex items-center gap-4">
          <Button onClick={handleSaveVenue}>Save Changes</Button>
          {saved && <span className="text-green-400 text-sm">Saved!</span>}
        </div>
      </Card>

      {/* Square Integration */}
      <Card className="bg-surface border-border p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-serif text-text">Square Integration</h2>
            <p className="text-sm text-text/50 mt-1">Connect your Square POS to sync sales, staff, and inventory data</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs ${hasSquare ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
            {hasSquare ? 'Connected' : 'Not Connected'}
          </span>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="text-sm text-text/50 block mb-2">Access Token</label>
            <input
              className="w-full bg-secondary border border-border rounded px-4 py-2 text-text font-mono text-sm"
              placeholder="EAAAl...paste your Square access token"
              type="password"
              value={squareConfig.accessToken}
              onChange={e => setSquareConfig({ ...squareConfig, accessToken: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm text-text/50 block mb-2">Location ID</label>
            <input
              className="w-full bg-secondary border border-border rounded px-4 py-2 text-text font-mono text-sm"
              placeholder="L...paste your Square location ID"
              value={squareConfig.locationId}
              onChange={e => setSquareConfig({ ...squareConfig, locationId: e.target.value })}
            />
          </div>
        </div>

        <div className="bg-secondary rounded-lg p-4 mb-6">
          <p className="text-sm text-text/70 mb-2 font-medium">How to get your Square credentials:</p>
          <ol className="text-sm text-text/50 space-y-1 list-decimal list-inside">
            <li>Go to <span className="text-accent">developer.squareup.com</span> and sign in with your Square account</li>
            <li>Click &ldquo;Create Application&rdquo; (free)</li>
            <li>Copy the <strong className="text-text/70">Access Token</strong> from the Credentials tab</li>
            <li>Copy the <strong className="text-text/70">Location ID</strong> from the Locations tab</li>
            <li>Paste them above and click Save</li>
          </ol>
        </div>

        <Button disabled={!hasSquare}>Save Square Configuration</Button>
        <p className="text-xs text-text/40 mt-3">Note: In production, credentials are stored securely as environment variables on the server, not in the browser.</p>
      </Card>

      {/* Notifications */}
      <Card className="bg-surface border-border p-8">
        <h2 className="text-xl font-serif text-text mb-6">Notifications</h2>
        <div className="space-y-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-4 h-4 accent-accent" />
            <span className="text-text/80 text-sm">Email notifications for new VIP inquiries</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-4 h-4 accent-accent" />
            <span className="text-text/80 text-sm">Low stock alerts</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 accent-accent" />
            <span className="text-text/80 text-sm">Daily sales summary email</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-4 h-4 accent-accent" />
            <span className="text-text/80 text-sm">Staff overtime alerts</span>
          </label>
        </div>
        <div className="mt-6">
          <Button>Save Notification Preferences</Button>
        </div>
      </Card>
    </div>
  )
}
