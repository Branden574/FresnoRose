import { NextResponse } from 'next/server'
import { getSquareSales, getSquareDailyRevenue, getSquareTransactions } from '@/lib/square'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type') || 'stats'
  const range = searchParams.get('range') || 'today'
  const page = parseInt(searchParams.get('page') || '1')

  if (type === 'transactions') {
    const data = await getSquareTransactions(page)
    return NextResponse.json(data)
  }

  if (type === 'chart') {
    const days = parseInt(searchParams.get('days') || '30')
    const data = await getSquareDailyRevenue(days)
    return NextResponse.json(data)
  }

  // Default: stats
  const [today, week, month] = await Promise.all([
    getSquareSales('today'),
    getSquareSales('week'),
    getSquareSales('month'),
  ])
  return NextResponse.json({ today, week, month })
}
