# Square POS Integration — Admin Dashboard

## Context

The Rose venue uses Square for point-of-sale, staff management, and inventory tracking. This spec adds three new admin dashboard pages that surface Square data (sales, staff, inventory) alongside the existing events and bookings management.

The venue has a regular Square business account. To connect, they will create a free application at developer.squareup.com linked to their account and provide an Access Token and Location ID.

## Architecture

**Service layer with mock fallback.** A single `lib/square.js` module exports all Square-related data functions. Each function checks for `SQUARE_ACCESS_TOKEN` in environment variables. If present, it calls the real Square API via `fetch`. If absent, it returns mock data that matches Square's response structures exactly. Admin pages consume these functions without knowing whether the data is real or mocked.

No Square SDK dependency is needed initially. When going live, either use raw `fetch` calls to Square's REST API or install the `square` npm package.

**Environment variables (in `.env.local` when ready):**
- `SQUARE_ACCESS_TOKEN` — OAuth or personal access token
- `SQUARE_LOCATION_ID` — The venue's Square location ID

## Navigation

Updated admin sidebar:

| Tab | Route | Status |
|-----|-------|--------|
| Dashboard | `/admin` | Existing — enhanced with Square summary stats |
| Events Manager | `/admin/events` | Existing — unchanged |
| Bookings & VIP | `/admin/bookings` | Existing — unchanged |
| Sales & Revenue | `/admin/sales` | **New** |
| Staff Management | `/admin/staff` | **New** |
| Menu & Inventory | `/admin/inventory` | **New** |
| Settings | `/admin/settings` | Existing placeholder |

## Page: Sales & Revenue (`/admin/sales`)

### Top stats row (4 cards)
- Today's Revenue
- This Week's Revenue
- This Month's Revenue
- Average Transaction Value

### Revenue chart
- CSS-based bar chart (no charting library) showing daily revenue for last 30 days
- Toggle: Daily / Weekly / Monthly

### Recent transactions table
- Columns: Time, Items Sold, Payment Method (Card/Cash/Other), Amount, Status (Completed/Refunded)
- 20 rows per page with pagination
- Click a row to see full order details

### Square API mapping
- `ListPayments` — transaction list with amounts and payment methods
- `ListOrders` — line item details (what was sold)
- `RetrieveLocation` — location-level summary data

## Page: Staff Management (`/admin/staff`)

### Staff roster table
- Columns: Name, Role, Status (Clocked In / Off), Hours Today, Pay Rate ($/hr)
- Roles: Bartender, Server, Security, DJ, Manager, Barback
- Action buttons per row: Edit, View Timecards, Remove

### Add/Edit staff modal
- Fields: Name, Email, Phone, Role (dropdown), Pay Rate ($/hr)
- Validation: Name and Role required, pay rate must be positive number

### Timecard view (per staff member)
- Table of shifts: Date, Clock In, Clock Out, Total Hours, Overtime Hours
- Editable clock in/out times for corrections
- Weekly summary: Total Hours, Regular Hours, Overtime Hours, Total Labor Cost

### Labor cost summary card (top of page)
- Total labor cost: Today / This Week / This Month
- Breakdown by role (e.g., Bartenders: $X, Security: $Y)

### Square API mapping
- `ListTeamMembers` — staff roster
- `CreateTeamMember` / `UpdateTeamMember` — add/edit staff
- `ListTeamMemberWages` — pay rates
- `SearchShifts` — timecards / clock in/out data

## Page: Menu & Inventory (`/admin/inventory`)

### Category filter tabs
All | Spirits | Champagne | Beer | Wine | Mixers | Food

### Item table
- Columns: Item Name, Category, Sell Price, Cost Price, Margin %, Stock Level, Reorder Point, Status
- Stock status badges: Green (above reorder point), Yellow (at or near reorder point), Red (below reorder point or zero)
- Action buttons: Edit, Restock (+quantity), Remove

### Add/Edit item modal
- Fields: Name, Category (dropdown), Sell Price, Cost Price (margin auto-calculated), Current Stock, Reorder Point, Supplier Name
- Validation: Name, category, sell price required. Cost must be less than sell price.

### Low stock alerts panel
- Displayed at top of page when any items are below reorder point
- Lists item name, current stock, reorder point, and a "Restock" button

### Square API mapping
- `ListCatalog` (type: ITEM) — menu items with prices
- `RetrieveInventoryCount` — stock levels per item
- `BatchChangeInventory` — restock / adjust quantities
- `UpsertCatalogObject` — create or update menu items

## Data Layer: `lib/square.js`

### Exports

```
// Sales
getSquareSales(dateRange: 'today'|'week'|'month') → { revenue, transactionCount, avgTransaction }
getSquareDailyRevenue(days: number) → [{ date, revenue }]
getSquareTransactions(page: number) → { transactions: [...], hasMore }

// Staff
getSquareStaff() → [{ id, name, email, phone, role, payRate, status, hoursToday }]
createSquareStaff(data) → staffMember
updateSquareStaff(id, data) → staffMember
removeSquareStaff(id) → void
getStaffTimecards(memberId, weekOf) → [{ date, clockIn, clockOut, totalHours, overtime }]
getSquareLaborCosts(dateRange) → { total, byRole: { Bartender: X, ... } }

// Inventory
getSquareInventory(category?: string) → [{ id, name, category, sellPrice, costPrice, margin, stock, reorderPoint, supplier, status }]
createInventoryItem(data) → item
updateInventoryItem(id, data) → item
restockItem(id, quantity) → item
removeInventoryItem(id) → void
getLowStockItems() → [items below reorder point]
```

### Mock data

Realistic nightclub inventory:
- Spirits: Hennessy VS ($14 sell / $7 cost), Grey Goose ($16 / $8), Don Julio 1942 ($30 / $18), etc.
- Champagne: Dom Perignon ($45 / $28), Ace of Spades ($60 / $38), Moet ($25 / $14)
- Beer: Corona ($8 / $2), Heineken ($8 / $2)
- Mixers: Cranberry Juice ($3 / $0.50), Red Bull ($6 / $1.50)

Staff roster (6-8 mock staff): bartenders, security, servers, a DJ, a manager with realistic Fresno-area pay rates.

Sales data: randomized realistic daily revenue ($8K-$25K range for a nightclub), transaction sizes ($15-$500).

## Enhanced Dashboard (`/admin` overview)

Add a "Square Summary" row to the existing dashboard page:
- Today's POS Revenue (from sales)
- Staff On Clock (from staff)
- Low Stock Alerts count (from inventory)
- Top Selling Item today

These sit alongside the existing stats (Total Revenue MTD, Tickets Sold, VIP Inquiries, Active Staff).

## Files to Create

| File | Purpose |
|------|---------|
| `lib/square.js` | Service layer with mock fallback |
| `lib/square-mock-data.js` | Mock data constants |
| `app/admin/sales/page.js` | Sales & Revenue page |
| `app/admin/staff/page.js` | Staff Management page |
| `app/admin/inventory/page.js` | Menu & Inventory page |

## Files to Modify

| File | Change |
|------|--------|
| `app/admin/layout.js` | Add new sidebar tabs with icons |
| `app/admin/page.js` | Add Square summary stats row |
| `.env.example` | Add SQUARE_ACCESS_TOKEN and SQUARE_LOCATION_ID placeholders |

## Going Live Checklist

When the venue provides Square credentials:
1. Add `SQUARE_ACCESS_TOKEN` and `SQUARE_LOCATION_ID` to `.env.local`
2. Each function in `lib/square.js` already has the real API call path — it activates automatically
3. Optionally install `square` npm package for typed SDK usage
4. Test each page with real data
5. Set up OAuth flow if they want token refresh (future enhancement)

## Verification

1. Navigate to `/admin/sales` — see mock sales data, chart, and transactions
2. Navigate to `/admin/staff` — see staff roster, add a new staff member, view timecards
3. Navigate to `/admin/inventory` — see drink menu, filter by category, restock an item, see low-stock alerts
4. Dashboard overview shows Square summary stats
5. All existing admin features (events, bookings) still work unchanged
