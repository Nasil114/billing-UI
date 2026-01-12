"use client"

import type { MenuItem, CartItem } from "@/types"
import { Plus } from "lucide-react"

interface MenuItemProps {
  item: MenuItem
  onAddToCart: (item: CartItem) => void
}

export default function MenuItemComponent({ item, onAddToCart }: MenuItemProps) {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition transform hover:scale-105 group">
      {/* Image Placeholder */}
      <div className="w-full h-40 bg-gradient-to-br from-blue-500 to-purple-600 relative overflow-hidden flex items-center justify-center">
        <div className="text-white text-4xl opacity-50">☕</div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg mb-1">{item.name}</h3>
        <p className="text-gray-400 text-xs mb-3">{item.category}</p>
        {item.description && <p className="text-gray-400 text-sm mb-3">{item.description}</p>}

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-400">₹{item.price.toFixed(2)}</span>
          <button
            onClick={() => onAddToCart({ ...item, quantity: 1 })}
            className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition flex items-center justify-center"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
