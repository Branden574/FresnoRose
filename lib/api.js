import { mockDb } from './data'

// Fetch wrappers that fall back to mockDb if API routes fail (e.g. in static preview)

export async function getEvents() {
  try {
    const res = await fetch('/api/events', { next: { revalidate: 0 } })
    if (!res.ok) throw new Error('API failed')
    return await res.json()
  } catch (error) {
    console.warn('Falling back to mock data for events')
    return mockDb.events
  }
}

export async function createEvent(data) {
  try {
    const res = await fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('API failed')
    return await res.json()
  } catch (error) {
    const newEvent = { id: Date.now().toString(), ...data, sold: 0 }
    mockDb.events.push(newEvent)
    return newEvent
  }
}

export async function getBookings() {
  try {
    const res = await fetch('/api/bookings', { next: { revalidate: 0 } })
    if (!res.ok) throw new Error('API failed')
    return await res.json()
  } catch (error) {
    console.warn('Falling back to mock data for bookings')
    return mockDb.bookings
  }
}

export async function createBooking(data) {
  try {
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('API failed')
    return await res.json()
  } catch (error) {
    const newBooking = { id: Date.now().toString(), ...data, status: 'New', createdAt: new Date().toISOString() }
    mockDb.bookings.unshift(newBooking)
    return newBooking
  }
}