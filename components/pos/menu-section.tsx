"use client"

import type { MenuItem, CartItem } from "@/types"
import MenuItemComponent from "./menu-item"

interface MenuSectionProps {
  categories: string[]
  selectedCategory: string
  onSelectCategory: (category: string) => void
  items: MenuItem[]
  onAddToCart: (item: CartItem) => void
}

export default function MenuSection({
  categories,
  selectedCategory,
  onSelectCategory,
  items,
  onAddToCart,
}: MenuSectionProps) {
  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="bg-gray-800 rounded-xl p-4 backdrop-blur">
        <h3 className="text-white font-semibold mb-3">Categories</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <MenuItemComponent key={item.id} item={item} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  )
}
