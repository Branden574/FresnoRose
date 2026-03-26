import { NextResponse } from 'next/server'
import { mockDb } from '@/lib/data'

export async function GET() {
  return NextResponse.json(mockDb.events)
}

export async function POST(request) {
  try {
    const body = await request.json()
    const newEvent = {
      id: Date.now().toString(),
      ...body,
      sold: 0
    }
    mockDb.events.push(newEvent)
    return NextResponse.json(newEvent, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create event' }, { status: 400 })
  }
}