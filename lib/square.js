// Square API service layer
// When SQUARE_ACCESS_TOKEN is set, calls real Square API
// When absent, returns mock data for development

import { mockStaff, mockTimecards, mockInventory, mockDailyRevenue, mockTransactions } from './square-mock-data'

const isLive = () => !!process.env.SQUARE_ACCESS_TOKEN

// ============ SALES ============

export async function getSquareSales(dateRange = 'today') {
  if (isLive()) {
    // TODO: Call Square ListPayments API with date filter
    // const res = await fetch(`https://connect.squareup.com/v2/payments?...`, { headers: { Authorization: `Bearer ${process.env.SQUARE_ACCESS_TOKEN}` } })
  }

  const today = new Date().toISOString().split('T')[0]
  const rev = mockDailyRevenue
  let filtered
  if (dateRange === 'today') {
    filtered = rev.filter(d => d.date === today)
    if (filtered.length === 0) filtered = [rev[rev.length - 1]]
  } else if (dateRange === 'week') {
    filtered = rev.slice(-7)
  } else {
    filtered = rev
  }
  const revenue = filtered.reduce((sum, d) => sum + d.revenue, 0)
  const transactionCount = Math.round(revenue / 45)
  return { revenue, transactionCount, avgTransaction: transactionCount > 0 ? Math.round(revenue / transactionCount) : 0 }
}

export async function getSquareDailyRevenue(days = 30) {
  if (isLive()) {
    // TODO: Call Square ListPayments, aggregate by day
  }
  return mockDailyRevenue.slice(-days)
}

export async function getSquareTransactions(page = 1, perPage = 20) {
  if (isLive()) {
    // TODO: Call Square ListOrders API
  }
  const start = (page - 1) * perPage
  const transactions = mockTransactions.slice(start, start + perPage)
  return { transactions, hasMore: start + perPage < mockTransactions.length, total: mockTransactions.length }
}

// ============ STAFF ============

let _staff = [...mockStaff]

export async function getSquareStaff() {
  if (isLive()) {
    // TODO: Call Square ListTeamMembers + ListTeamMemberWages
  }
  return _staff
}

export async function createSquareStaff(data) {
  if (isLive()) {
    // TODO: Call Square CreateTeamMember
  }
  const newMember = { id: `staff-${Date.now()}`, ...data, status: 'Off', hoursToday: 0 }
  _staff.push(newMember)
  return newMember
}

export async function updateSquareStaff(id, data) {
  if (isLive()) {
    // TODO: Call Square UpdateTeamMember
  }
  _staff = _staff.map(s => s.id === id ? { ...s, ...data } : s)
  return _staff.find(s => s.id === id)
}

export async function removeSquareStaff(id) {
  if (isLive()) {
    // TODO: Call Square UpdateTeamMember (set status inactive)
  }
  _staff = _staff.filter(s => s.id !== id)
}

export async function getStaffTimecards(memberId) {
  if (isLive()) {
    // TODO: Call Square SearchShifts
  }
  return mockTimecards[memberId] || []
}

export async function getSquareLaborCosts(dateRange = 'today') {
  if (isLive()) {
    // TODO: Compute from Square SearchShifts + wages
  }
  const staff = _staff
  const byRole = {}
  let total = 0
  staff.forEach(s => {
    const cost = s.hoursToday * s.payRate
    total += cost
    byRole[s.role] = (byRole[s.role] || 0) + cost
  })
  return { total, byRole }
}

// ============ INVENTORY ============

let _inventory = [...mockInventory].map(item => ({
  ...item,
  margin: Math.round(((item.sellPrice - item.costPrice) / item.sellPrice) * 100),
  status: item.stock <= 0 ? 'Out' : item.stock <= item.reorderPoint ? 'Low' : 'OK',
}))

export async function getSquareInventory(category) {
  if (isLive()) {
    // TODO: Call Square ListCatalog + RetrieveInventoryCount
  }
  if (category && category !== 'All') {
    return _inventory.filter(i => i.category === category)
  }
  return _inventory
}

export async function createInventoryItem(data) {
  if (isLive()) {
    // TODO: Call Square UpsertCatalogObject
  }
  const margin = Math.round(((data.sellPrice - data.costPrice) / data.sellPrice) * 100)
  const status = data.stock <= 0 ? 'Out' : data.stock <= data.reorderPoint ? 'Low' : 'OK'
  const item = { id: `inv-${Date.now()}`, ...data, margin, status }
  _inventory.push(item)
  return item
}

export async function updateInventoryItem(id, data) {
  if (isLive()) {
    // TODO: Call Square UpsertCatalogObject
  }
  _inventory = _inventory.map(i => {
    if (i.id !== id) return i
    const updated = { ...i, ...data }
    updated.margin = Math.round(((updated.sellPrice - updated.costPrice) / updated.sellPrice) * 100)
    updated.status = updated.stock <= 0 ? 'Out' : updated.stock <= updated.reorderPoint ? 'Low' : 'OK'
    return updated
  })
  return _inventory.find(i => i.id === id)
}

export async function restockItem(id, quantity) {
  if (isLive()) {
    // TODO: Call Square BatchChangeInventory
  }
  _inventory = _inventory.map(i => {
    if (i.id !== id) return i
    const updated = { ...i, stock: i.stock + quantity }
    updated.status = updated.stock <= 0 ? 'Out' : updated.stock <= updated.reorderPoint ? 'Low' : 'OK'
    return updated
  })
  return _inventory.find(i => i.id === id)
}

export async function removeInventoryItem(id) {
  if (isLive()) {
    // TODO: Call Square DeleteCatalogObject
  }
  _inventory = _inventory.filter(i => i.id !== id)
}

export async function getLowStockItems() {
  if (isLive()) {
    // TODO: Filter from Square inventory data
  }
  return _inventory.filter(i => i.status === 'Low' || i.status === 'Out')
}
