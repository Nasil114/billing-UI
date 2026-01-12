"use client"

import { useState } from "react"
import { useMenu } from "@/context/menu-context"
import { Calendar, TrendingUp, ArrowLeft, FileText, BarChart3 } from "lucide-react"
import Link from "next/link"

export default function OrdersPage() {
  const { orders, getDailyRevenue } = useMenu()
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])

  const today = new Date(selectedDate)
  const dailyOrders = orders.filter((order) => {
    const orderDate = new Date(order.timestamp)
    return (
      orderDate.getFullYear() === today.getFullYear() &&
      orderDate.getMonth() === today.getMonth() &&
      orderDate.getDate() === today.getDate()
    )
  })

  const dailyRevenue = dailyOrders.reduce((sum, order) => sum + order.total, 0)
  const totalOrders = dailyOrders.length

  // Calculate all-time stats
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)
  const allTimeOrders = orders.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Kodangade Cafe</h1>
            <p className="text-purple-100 text-sm mt-1">Order History & Analytics</p>
          </div>

          <div className="flex gap-3">
            <Link href="/admin">
              <button className="flex items-center gap-2 bg-purple-500 hover:bg-purple-400 px-6 py-2 rounded-lg font-semibold transition">
                <BarChart3 className="w-5 h-5" />
                Dashboard
              </button>
            </Link>
            <Link href="/pos">
              <button className="flex items-center gap-2 bg-purple-500 hover:bg-purple-400 px-6 py-2 rounded-lg font-semibold transition">
                POS
              </button>
            </Link>
            <Link href="/">
              <button className="flex items-center gap-2 bg-purple-500 hover:bg-purple-400 px-4 py-2 rounded-lg transition">
                <ArrowLeft className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* All-time Stats */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 opacity-80" />
              <div>
                <p className="text-purple-100 text-sm">Total Revenue (All Time)</p>
                <p className="text-3xl font-bold">₹{totalRevenue.toFixed(2)}</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 opacity-80" />
              <div>
                <p className="text-indigo-100 text-sm">Total Orders (All Time)</p>
                <p className="text-3xl font-bold">{allTimeOrders}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Orders Section */}
        <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Calendar className="w-6 h-6 text-purple-400" />
              <h2 className="text-2xl font-bold text-white">Daily Orders</h2>
            </div>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-purple-500 focus:outline-none"
            />
          </div>

          {/* Daily Stats */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg p-4">
              <p className="text-emerald-100 text-sm">Daily Revenue</p>
              <p className="text-3xl font-bold text-white mt-1">₹{dailyRevenue.toFixed(2)}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-4">
              <p className="text-blue-100 text-sm">Total Orders</p>
              <p className="text-3xl font-bold text-white mt-1">{totalOrders}</p>
            </div>
          </div>

          {/* Orders List */}
          {dailyOrders.length === 0 ? (
            <div className="text-center py-12">
              <TrendingUp className="w-12 h-12 mx-auto mb-3 text-gray-500 opacity-50" />
              <p className="text-gray-400">No orders for this date</p>
            </div>
          ) : (
            <div className="space-y-3">
              {dailyOrders.map((order) => (
                <div key={order.id} className="bg-gray-700 rounded-lg p-4 hover:bg-gray-600 transition">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-white font-semibold">Order #{order.id.slice(0, 8)}</p>
                      <p className="text-gray-300 text-sm">
                        {new Date(order.timestamp).toLocaleString()}
                      </p>
                      <p className="text-gray-400 text-xs mt-1">
                        Payment: {order.paymentMethod || "Cash"}
                      </p>
                    </div>
                    <p className="text-emerald-400 font-bold text-xl">₹{order.total.toFixed(2)}</p>
                  </div>
                  <div className="border-t border-gray-600 pt-2 mt-2">
                    <p className="text-gray-400 text-xs mb-1">Items:</p>
                    <div className="text-gray-300 text-sm space-y-1">
                      {order.items.map((item) => (
                        <p key={item.id} className="flex justify-between">
                          <span>{item.name}</span>
                          <span>× {item.quantity} = ₹{(item.price * item.quantity).toFixed(2)}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* All Orders List */}
        {orders.length > 0 && (
          <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-white mb-4">All Orders (Recent First)</h2>
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {orders
                .slice()
                .reverse()
                .map((order) => (
                  <div key={order.id} className="bg-gray-700 rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-white font-semibold">Order #{order.id.slice(0, 8)}</p>
                        <p className="text-gray-300 text-sm">
                          {new Date(order.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <p className="text-purple-400 font-bold">₹{order.total.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
