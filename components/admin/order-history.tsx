"use client"

import { useState } from "react"
import { useMenu } from "@/context/menu-context"
import { Calendar, TrendingUp } from "lucide-react"

export default function OrderHistory() {
  const { orders } = useMenu()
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

  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Calendar className="w-6 h-6 text-emerald-400" />
          <h2 className="text-2xl font-bold text-white">Order History</h2>
        </div>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-emerald-500 focus:outline-none"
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
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {dailyOrders.map((order) => (
            <div key={order.id} className="bg-gray-700 rounded-lg p-4 hover:bg-gray-600 transition">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-white font-semibold">Order #{order.id.slice(0, 8)}</p>
                  <p className="text-gray-300 text-sm">{new Date(order.timestamp).toLocaleTimeString()}</p>
                </div>
                <p className="text-emerald-400 font-bold text-lg">₹{order.total.toFixed(2)}</p>
              </div>
              <div className="text-gray-300 text-sm space-y-1">
                {order.items.map((item) => (
                  <p key={item.id}>
                    {item.name} × {item.quantity}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
