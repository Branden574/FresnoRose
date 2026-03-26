'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { createBooking } from '@/lib/api'

export default function VIPPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: '',
    type: 'VIP Table',
    notes: ''
  })
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await createBooking(formData)
      setStatus('success')
      setFormData({ name: '', email: '', phone: '', date: '', guests: '', type: 'VIP Table', notes: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  return (
    <div className="min-h-screen pt-32 pb-24 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-text mb-6">VIP & Private Events</h1>
          <p className="text-xl text-text/60">Elevate your evening. Submit an inquiry for table service, corporate events, or private celebrations.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-surface border border-border p-8 md:p-12 rounded-lg shadow-luxury"
        >
          {status === 'success' ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h3 className="text-3xl font-serif text-text mb-4">Inquiry Received</h3>
              <p className="text-text/70">Our concierge team will contact you shortly to confirm your reservation details.</p>
              <Button className="mt-8" onClick={() => setStatus('idle')}>Submit Another</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Full Name" name="name" required value={formData.name} onChange={handleChange} />
                <Input label="Email Address" type="email" name="email" required value={formData.email} onChange={handleChange} />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Phone Number" type="tel" name="phone" required value={formData.phone} onChange={handleChange} />
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-text/80">Inquiry Type</label>
                  <select 
                    name="type" 
                    value={formData.type} 
                    onChange={handleChange}
                    className="w-full bg-secondary border border-border rounded-md px-4 py-3 text-text focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-300"
                  >
                    <option value="VIP Table">VIP Bottle Service</option>
                    <option value="Private Event">Private Event</option>
                    <option value="Corporate">Corporate Gathering</option>
                    <option value="Wedding">Wedding / Reception</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Requested Date" type="date" name="date" required value={formData.date} onChange={handleChange} />
                <Input label="Estimated Guest Count" type="number" name="guests" required value={formData.guests} onChange={handleChange} />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-text/80">Additional Notes</label>
                <textarea 
                  name="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full bg-secondary border border-border rounded-md px-4 py-3 text-text focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors duration-300"
                  placeholder="Tell us about your special requests..."
                ></textarea>
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={status === 'loading'}>
                {status === 'loading' ? 'Submitting...' : 'Submit Inquiry'}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  )
}