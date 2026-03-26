import { NextResponse } from 'next/server'
import { getSquareInventory, createInventoryItem, updateInventoryItem, removeInventoryItem, getLowStockItems } from '@/lib/square'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const type = searchParams.get('type')

  if (type === 'lowstock') {
    const items = await getLowStockItems()
    return NextResponse.json(items)
  }

  const items = await getSquareInventory(category)
  return NextResponse.json(items)
}

export async function POST(request) {
  const data = await request.json()
  const item = await createInventoryItem(data)
  return NextResponse.json(item)
}

export async function PUT(request) {
  const { id, ...data } = await request.json()
  const item = await updateInventoryItem(id, data)
  return NextResponse.json(item)
}

export async function DELETE(request) {
  const { id } = await request.json()
  await removeInventoryItem(id)
  return NextResponse.json({ success: true })
}
