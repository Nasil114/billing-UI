"use client"

import type { MenuItem } from "@/types"
import { TrendingUp, Package, DollarSign, Utensils } from "lucide-react"

interface AnalyticsProps {
  items: MenuItem[]
}

export default function Analytics({ items }: AnalyticsProps) {
  const totalItems = items.length
  const categories = new Set(items.map((item) => item.category)).size
  const avgPrice = items.length > 0 ? (items.reduce((sum, item) => sum + item.price, 0) / items.length).toFixed(2) : 0
  const totalValue = items.reduce((sum, item) => sum + item.price, 0).toFixed(2)

  const stats = [
    {
      icon: Package,
      label: "Total Items",
      value: totalItems,
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Utensils,
      label: "Categories",
      value: categories,
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: DollarSign,
      label: "Average Price",
      value: `₹${avgPrice}`,
      color: "from-emerald-500 to-emerald-600",
    },
    {
      icon: TrendingUp,
      label: "Total Inventory Value",
      value: `₹${totalValue}`,
      color: "from-orange-500 to-orange-600",
    },
  ]

  return (
    <div className="grid md:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div
            key={index}
            className={`bg-gradient-to-br ₹{stat.color} rounded-xl p-6 text-white shadow-lg transform hover:scale-105 transition`}
          >
            <div className="flex items-center justify-between mb-2">
              <Icon className="w-6 h-6 opacity-80" />
            </div>
            <p className="text-sm font-semibold text-white opacity-90 mb-1">{stat.label}</p>
            <p className="text-3xl font-bold">{stat.value}</p>
          </div>
        )
      })}
    </div>
  )
}
