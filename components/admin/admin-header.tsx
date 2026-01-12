"use client"

import Link from "next/link"
import { Plus, ShoppingCart, ArrowLeft, FileText } from "lucide-react"

interface AdminHeaderProps {
  onAddClick: () => void
}

export default function AdminHeader({ onAddClick }: AdminHeaderProps) {
  return (
    <header className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Kodangade Cafe</h1>
          <p className="text-emerald-100 text-sm mt-1">Admin Dashboard</p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onAddClick}
            className="flex items-center gap-2 bg-white text-emerald-600 px-6 py-2 rounded-lg font-semibold hover:bg-emerald-50 transition"
          >
            <Plus className="w-5 h-5" />
            Add Item
          </button>
          <Link href="/admin/orders">
            <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 px-6 py-2 rounded-lg font-semibold transition">
              <FileText className="w-5 h-5" />
              Orders
            </button>
          </Link>
          <Link href="/pos">
            <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 px-6 py-2 rounded-lg font-semibold transition">
              <ShoppingCart className="w-5 h-5" />
              POS
            </button>
          </Link>
          <Link href="/">
            <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 px-4 py-2 rounded-lg transition">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </div>
    </header>
  )
}
