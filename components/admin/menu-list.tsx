"use client"

import { useState, useMemo } from "react"
import type { MenuItem } from "@/types"
import { Edit2, Trash2, Search, X } from "lucide-react"
import { useMenu } from "@/context/menu-context"
import EditMenuModal from "./edit-menu-modal"

interface MenuListProps {
  items: MenuItem[]
}

export default function MenuList({ items }: MenuListProps) {
  const { deleteItem } = useMenu()
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)

  // Get unique categories
  const categories = useMemo(() => {
    const cats = ["All", ...new Set(items.map((item) => item.category))]
    return cats
  }, [items])

  // Filter items based on search query and category
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [items, searchQuery, selectedCategory])

  // Group items by category for display
  const groupedItems = useMemo(() => {
    if (searchQuery || selectedCategory === "All") {
      return { "": filteredItems }
    }
    return filteredItems.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = []
      }
      acc[item.category].push(item)
      return acc
    }, {} as Record<string, MenuItem[]>)
  }, [filteredItems, searchQuery, selectedCategory])

  const MenuItemCard = ({ item }: { item: MenuItem }) => (
    <div className="bg-gray-700 rounded-xl overflow-hidden group">
      {/* Image */}
      <div className="relative h-36 overflow-hidden">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-4xl">🍽️</span>
          </div>
        )}
        <div className="absolute top-2 right-2 flex gap-1">
          <button
            onClick={() => setEditingItem(item)}
            className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => deleteItem(item.id)}
            className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <div className="absolute top-2 left-2 bg-blue-600 text-white px-2 py-1 rounded-lg text-xs font-semibold">
          {item.category}
        </div>
        <div className="absolute bottom-2 right-2 bg-emerald-500 text-white px-2 py-1 rounded-lg text-sm font-bold">
          ₹{item.price.toFixed(0)}
        </div>
      </div>

      {/* Details */}
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg">{item.name}</h3>
        <p className="text-gray-400 text-sm mt-1 line-clamp-2">{item.description || "No description"}</p>
      </div>
    </div>
  )

  if (items.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-lg">No menu items yet. Create your first item!</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Search & Category Filter */}
      <div className="bg-gray-700 rounded-xl p-4">
        {/* Search Box */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search items by name or category..."
            className="w-full bg-gray-600 text-white pl-10 pr-10 py-3 rounded-lg border border-gray-500 focus:border-blue-500 focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div>
          <h3 className="text-white font-semibold mb-3 text-sm">Filter by Category</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition text-sm ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                    : "bg-gray-600 text-gray-300 hover:bg-gray-500"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      {searchQuery || selectedCategory === "All" ? (
        <>
          <div className="flex items-center justify-between">
            <h3 className="text-white font-semibold">
              {searchQuery ? `Search Results (${filteredItems.length})` : `All Items (${filteredItems.length})`}
            </h3>
          </div>
          {filteredItems.length === 0 ? (
            <div className="bg-gray-700 rounded-xl p-12 text-center text-gray-400">
              <p className="text-lg">No items found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredItems.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </>
      ) : (
        <>
          {Object.entries(groupedItems).map(([category, categoryItems]) => (
            <div key={category}>
              <div className="flex items-center gap-3 mb-3">
                <h3 className="text-white font-semibold text-lg">{category}</h3>
                <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                  {categoryItems.length}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {categoryItems.map((item) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))}
        </>
      )}

      {/* Edit Modal */}
      {editingItem && <EditMenuModal item={editingItem} onClose={() => setEditingItem(null)} />}
    </div>
  )
}
