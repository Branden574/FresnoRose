'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import { getEvents } from '@/lib/api'

export default function EventDetail() {
  const { id } = useParams()
  const router = useRouter()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [purchasing, setPurchasing] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const data = await getEvents()
        const found = data.find(e => e.id === id)
        if (found) setEvent(found)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const handlePurchase = () => {
    setPurchasing(true)
    // Simulate Stripe checkout flow
    setTimeout(() => {
      alert(`Successfully purchased ticket for ${event.title}! (Mock Flow)`)
      setPurchasing(false)
      router.push('/dashboard')
    }, 1500)
  }

  if (loading) return <div className="min-h-screen pt-32 flex justify-center"><div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div></div>
  if (!event) return <div className="min-h-screen pt-32 text-center text-text">Event not found.</div>

  return (
    <div className="min-h-screen pt-24 pb-24 bg-background">
      <div className="relative h-[50vh] w-full">
        <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10 -mt-32">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="bg-surface border border-border rounded-lg p-8 md:p-12 shadow-luxury">
              <p className="text-accent font-bold tracking-widest text-sm uppercase mb-4">
                {new Date(event.date).toLocaleString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
              </p>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-text mb-8">{event.title}</h1>
              
              <div className="prose prose-invert max-w-none">
                <p className="text-lg text-text/80 leading-relaxed mb-8">{event.description}</p>
                <h3 className="text-2xl font-serif text-text mb-4">Dress Code</h3>
                <p className="text-text/70 mb-8">Strictly enforced upscale fashionable attire. No athletic wear, shorts, or open-toed shoes for men. Management reserves all rights.</p>
                <h3 className="text-2xl font-serif text-text mb-4">Venue Policies</h3>
                <p className="text-text/70">21+ Event. Valid physical ID required for entry. All ticket sales are final.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-secondary border border-border rounded-lg p-8 sticky top-32 shadow-luxury">
              <h3 className="text-2xl font-serif font-bold text-text mb-6">Tickets</h3>
              
              <div className="border border-border rounded-md p-4 mb-6 flex justify-between items-center bg-surface">
                <div>
                  <h4 className="font-bold text-text">General Admission</h4>
                  <p className="text-sm text-text/60">Tier 1 Release</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-serif text-text">${event.price}</p>
                </div>
              </div>

              <div className="flex justify-between text-text/60 text-sm mb-8 pb-6 border-b border-border">
                <span>Availability</span>
                <span>{event.capacity - event.sold} remaining</span>
              </div>

              <Button 
                className="w-full mb-4" 
                size="lg" 
                onClick={handlePurchase}
                disabled={purchasing || event.sold >= event.capacity}
              >
                {purchasing ? 'Processing...' : event.sold >= event.capacity ? 'Sold Out' : 'Purchase via Stripe'}
              </Button>
              
              <Link href="/vip">
                <Button variant="outline" className="w-full">Request VIP Table</Button>
              </Link>

              <p className="text-center text-xs text-text/40 mt-6">Secure encrypted checkout powered by Stripe.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  )
}