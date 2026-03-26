// Mock data matching Square API response structures
// Used when SQUARE_ACCESS_TOKEN is not set

export const mockStaff = [
  { id: 'staff-1', name: 'Marcus Williams', email: 'marcus@therose.com', phone: '559-555-0101', role: 'Manager', payRate: 35, status: 'Clocked In', hoursToday: 6.5 },
  { id: 'staff-2', name: 'Jasmine Torres', email: 'jasmine@therose.com', phone: '559-555-0102', role: 'Bartender', payRate: 22, status: 'Clocked In', hoursToday: 4.0 },
  { id: 'staff-3', name: 'DeAndre Johnson', email: 'deandre@therose.com', phone: '559-555-0103', role: 'Bartender', payRate: 22, status: 'Clocked In', hoursToday: 4.0 },
  { id: 'staff-4', name: 'Sofia Ramirez', email: 'sofia@therose.com', phone: '559-555-0104', role: 'Server', payRate: 18, status: 'Clocked In', hoursToday: 5.0 },
  { id: 'staff-5', name: 'Tyrell Banks', email: 'tyrell@therose.com', phone: '559-555-0105', role: 'Security', payRate: 25, status: 'Clocked In', hoursToday: 6.0 },
  { id: 'staff-6', name: 'Kevin Mitchell', email: 'kevin@therose.com', phone: '559-555-0106', role: 'Security', payRate: 25, status: 'Off', hoursToday: 0 },
  { id: 'staff-7', name: 'DJ Roso', email: 'roso@therose.com', phone: '559-555-0107', role: 'DJ', payRate: 30, status: 'Clocked In', hoursToday: 3.0 },
  { id: 'staff-8', name: 'Aaliyah Chen', email: 'aaliyah@therose.com', phone: '559-555-0108', role: 'Barback', payRate: 16, status: 'Off', hoursToday: 0 },
]

export const mockTimecards = {
  'staff-1': [
    { date: '2026-03-25', clockIn: '16:00', clockOut: '01:00', totalHours: 9, overtime: 1 },
    { date: '2026-03-24', clockIn: '17:00', clockOut: '02:00', totalHours: 9, overtime: 1 },
    { date: '2026-03-23', clockIn: '18:00', clockOut: '02:00', totalHours: 8, overtime: 0 },
    { date: '2026-03-22', clockIn: '16:00', clockOut: '00:00', totalHours: 8, overtime: 0 },
    { date: '2026-03-21', clockIn: '17:00', clockOut: '01:00', totalHours: 8, overtime: 0 },
  ],
  'staff-2': [
    { date: '2026-03-25', clockIn: '19:00', clockOut: '02:30', totalHours: 7.5, overtime: 0 },
    { date: '2026-03-24', clockIn: '19:00', clockOut: '03:00', totalHours: 8, overtime: 0 },
    { date: '2026-03-23', clockIn: '20:00', clockOut: '03:00', totalHours: 7, overtime: 0 },
    { date: '2026-03-22', clockIn: '19:00', clockOut: '02:00', totalHours: 7, overtime: 0 },
  ],
  'staff-3': [
    { date: '2026-03-25', clockIn: '19:00', clockOut: '02:30', totalHours: 7.5, overtime: 0 },
    { date: '2026-03-24', clockIn: '20:00', clockOut: '03:00', totalHours: 7, overtime: 0 },
    { date: '2026-03-22', clockIn: '19:00', clockOut: '03:00', totalHours: 8, overtime: 0 },
  ],
}

export const mockInventory = [
  // Spirits
  { id: 'inv-1', name: 'Hennessy VS', category: 'Spirits', sellPrice: 14, costPrice: 7, stock: 48, reorderPoint: 20, supplier: 'Southern Glazers' },
  { id: 'inv-2', name: 'Grey Goose', category: 'Spirits', sellPrice: 16, costPrice: 8, stock: 35, reorderPoint: 15, supplier: 'Southern Glazers' },
  { id: 'inv-3', name: 'Don Julio 1942', category: 'Spirits', sellPrice: 30, costPrice: 18, stock: 12, reorderPoint: 8, supplier: 'RNDC' },
  { id: 'inv-4', name: 'Casamigos Reposado', category: 'Spirits', sellPrice: 18, costPrice: 10, stock: 22, reorderPoint: 10, supplier: 'RNDC' },
  { id: 'inv-5', name: 'Patron Silver', category: 'Spirits', sellPrice: 16, costPrice: 9, stock: 30, reorderPoint: 12, supplier: 'RNDC' },
  { id: 'inv-6', name: 'Jack Daniels', category: 'Spirits', sellPrice: 12, costPrice: 5, stock: 40, reorderPoint: 15, supplier: 'Southern Glazers' },
  // Champagne
  { id: 'inv-7', name: 'Dom Perignon', category: 'Champagne', sellPrice: 45, costPrice: 28, stock: 6, reorderPoint: 4, supplier: 'RNDC' },
  { id: 'inv-8', name: 'Ace of Spades', category: 'Champagne', sellPrice: 60, costPrice: 38, stock: 3, reorderPoint: 4, supplier: 'RNDC' },
  { id: 'inv-9', name: 'Moet & Chandon', category: 'Champagne', sellPrice: 25, costPrice: 14, stock: 10, reorderPoint: 6, supplier: 'Southern Glazers' },
  { id: 'inv-10', name: 'Veuve Clicquot', category: 'Champagne', sellPrice: 30, costPrice: 18, stock: 8, reorderPoint: 5, supplier: 'Southern Glazers' },
  // Beer
  { id: 'inv-11', name: 'Corona Extra', category: 'Beer', sellPrice: 8, costPrice: 2, stock: 120, reorderPoint: 48, supplier: 'Anheuser-Busch' },
  { id: 'inv-12', name: 'Heineken', category: 'Beer', sellPrice: 8, costPrice: 2, stock: 96, reorderPoint: 48, supplier: 'Heineken USA' },
  { id: 'inv-13', name: 'Modelo Especial', category: 'Beer', sellPrice: 8, costPrice: 2.50, stock: 72, reorderPoint: 36, supplier: 'Anheuser-Busch' },
  // Wine
  { id: 'inv-14', name: 'Caymus Cabernet', category: 'Wine', sellPrice: 22, costPrice: 12, stock: 15, reorderPoint: 6, supplier: 'RNDC' },
  { id: 'inv-15', name: 'Whispering Angel Rose', category: 'Wine', sellPrice: 18, costPrice: 10, stock: 18, reorderPoint: 8, supplier: 'Southern Glazers' },
  // Mixers
  { id: 'inv-16', name: 'Red Bull', category: 'Mixers', sellPrice: 6, costPrice: 1.50, stock: 200, reorderPoint: 80, supplier: 'Sysco' },
  { id: 'inv-17', name: 'Cranberry Juice', category: 'Mixers', sellPrice: 3, costPrice: 0.50, stock: 60, reorderPoint: 24, supplier: 'Sysco' },
  { id: 'inv-18', name: 'Pineapple Juice', category: 'Mixers', sellPrice: 3, costPrice: 0.50, stock: 45, reorderPoint: 24, supplier: 'Sysco' },
  // Food
  { id: 'inv-19', name: 'Wings Platter', category: 'Food', sellPrice: 18, costPrice: 6, stock: 30, reorderPoint: 10, supplier: 'Sysco' },
  { id: 'inv-20', name: 'Shrimp Cocktail', category: 'Food', sellPrice: 22, costPrice: 9, stock: 15, reorderPoint: 8, supplier: 'Sysco' },
]

// Generate 30 days of revenue data
function generateDailyRevenue() {
  const days = []
  for (let i = 29; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const isWeekend = d.getDay() === 0 || d.getDay() === 5 || d.getDay() === 6
    const base = isWeekend ? 18000 : 9000
    const variance = Math.floor(Math.random() * 7000)
    days.push({
      date: d.toISOString().split('T')[0],
      revenue: base + variance,
    })
  }
  return days
}

export const mockDailyRevenue = generateDailyRevenue()

const itemNames = ['Hennessy VS', 'Grey Goose', 'Don Julio 1942', 'Corona Extra', 'Red Bull', 'Patron Silver', 'Moet & Chandon', 'Casamigos Reposado', 'Jack Daniels', 'Heineken']
const paymentMethods = ['Card', 'Card', 'Card', 'Cash', 'Apple Pay']

function generateTransactions() {
  const txns = []
  for (let i = 0; i < 50; i++) {
    const numItems = Math.floor(Math.random() * 4) + 1
    const items = []
    let total = 0
    for (let j = 0; j < numItems; j++) {
      const item = itemNames[Math.floor(Math.random() * itemNames.length)]
      const qty = Math.floor(Math.random() * 3) + 1
      const price = mockInventory.find(inv => inv.name === item)?.sellPrice || 12
      items.push({ name: item, quantity: qty, price })
      total += price * qty
    }
    const hour = 19 + Math.floor(Math.random() * 7)
    const min = Math.floor(Math.random() * 60)
    txns.push({
      id: `txn-${i + 1}`,
      time: `${hour > 23 ? hour - 24 : hour}:${String(min).padStart(2, '0')}`,
      items,
      paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
      amount: total,
      status: Math.random() > 0.05 ? 'Completed' : 'Refunded',
    })
  }
  return txns
}

export const mockTransactions = generateTransactions()
