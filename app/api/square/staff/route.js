import { NextResponse } from 'next/server'
import { getSquareStaff, createSquareStaff, updateSquareStaff, removeSquareStaff, getSquareLaborCosts, getStaffTimecards } from '@/lib/square'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type')
  const memberId = searchParams.get('memberId')

  if (type === 'labor') {
    const data = await getSquareLaborCosts()
    return NextResponse.json(data)
  }

  if (type === 'timecards' && memberId) {
    const data = await getStaffTimecards(memberId)
    return NextResponse.json(data)
  }

  const staff = await getSquareStaff()
  return NextResponse.json(staff)
}

export async function POST(request) {
  const data = await request.json()
  const member = await createSquareStaff(data)
  return NextResponse.json(member)
}

export async function PUT(request) {
  const { id, ...data } = await request.json()
  const member = await updateSquareStaff(id, data)
  return NextResponse.json(member)
}

export async function DELETE(request) {
  const { id } = await request.json()
  await removeSquareStaff(id)
  return NextResponse.json({ success: true })
}
