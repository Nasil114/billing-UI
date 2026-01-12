"use client"
import Link from "next/link"
import { ShoppingCart, BarChart3 } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center">
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Kodangade Cafe</h1>
          <p className="text-xl text-gray-200">Modern POS & Admin Dashboard</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl">
          {/* POS Interface */}
          <Link href="/pos">
            <div className="bg-white rounded-2xl p-8 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all cursor-pointer h-full flex flex-col items-center justify-center">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-xl mb-4">
                <ShoppingCart className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">POS System</h2>
              <p className="text-gray-600">Browse menu, add items & checkout</p>
            </div>
          </Link>

          {/* Admin Panel */}
          <Link href="/admin">
            <div className="bg-white rounded-2xl p-8 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all cursor-pointer h-full flex flex-col items-center justify-center">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-4 rounded-xl mb-4">
                <BarChart3 className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Admin Panel</h2>
              <p className="text-gray-600">Manage menu & pricing</p>
            </div>
          </Link>
        </div>
      </div>
    </main>
  )
}
