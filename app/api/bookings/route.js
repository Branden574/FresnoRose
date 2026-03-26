import { NextResponse } from 'next/server'
import { mockDb } from '@/lib/data'

export async function GET() {
  return NextResponse.json(mockDb.bookings)
}

export async function POST(request) {
  try {
    const body = await request.json()
    const newBooking = {
      id: Date.now().toString(),
      ...body,
      status: 'New',
      createdAt: new Date().toISOString()
    }
    mockDb.bookings.unshift(newBooking) // Add to top
    return NextResponse.json(newBooking, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 400 })
  }
}