import Link from 'next/link'
import { LayoutDashboard, Calendar, Ticket, DollarSign, Users, Package, Settings } from 'lucide-react'

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-background pt-20">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-surface border-r border-border hidden md:flex flex-col">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-serif font-bold text-text">Admin Portal</h2>
          <p className="text-xs text-text/50 mt-1">Super Admin</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 text-text/80 hover:text-text hover:bg-secondary rounded-md transition-colors">
            <LayoutDashboard size={18} /> Dashboard
          </Link>
          <Link href="/admin/events" className="flex items-center gap-3 px-4 py-3 text-text/80 hover:text-text hover:bg-secondary rounded-md transition-colors">
            <Calendar size={18} /> Events Manager
          </Link>
          <Link href="/admin/bookings" className="flex items-center gap-3 px-4 py-3 text-text/80 hover:text-text hover:bg-secondary rounded-md transition-colors">
            <Ticket size={18} /> Bookings & VIP
          </Link>

          <div className="border-t border-border my-3" />

          <Link href="/admin/sales" className="flex items-center gap-3 px-4 py-3 text-text/80 hover:text-text hover:bg-secondary rounded-md transition-colors">
            <DollarSign size={18} /> Sales & Revenue
          </Link>
          <Link href="/admin/staff" className="flex items-center gap-3 px-4 py-3 text-text/80 hover:text-text hover:bg-secondary rounded-md transition-colors">
            <Users size={18} /> Staff Management
          </Link>
          <Link href="/admin/inventory" className="flex items-center gap-3 px-4 py-3 text-text/80 hover:text-text hover:bg-secondary rounded-md transition-colors">
            <Package size={18} /> Menu & Inventory
          </Link>

          <div className="border-t border-border my-3" />

          <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 text-text/80 hover:text-text hover:bg-secondary rounded-md transition-colors">
            <Settings size={18} /> Settings
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
