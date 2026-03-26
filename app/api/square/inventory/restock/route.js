import { NextResponse } from 'next/server'
import { restockItem } from '@/lib/square'

export async function POST(request) {
  const { id, quantity } = await request.json()
  const item = await restockItem(id, quantity)
  return NextResponse.json(item)
}
