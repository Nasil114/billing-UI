"use client"

import { useState, useCallback, useMemo } from "react"
import { useMenu } from "@/context/menu-context"
import type { CartItem as CartItemType, MenuItem } from "@/types"
import Cart from "@/components/pos/cart"
import Header from "@/components/pos/header"
import { Search, X } from "lucide-react"

export default function POSPage() {
  const { items } = useMenu()
  const [cartItems, setCartItems] = useState<CartItemType[]>([])
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  // Get unique categories
  const categories = useMemo(() => {
    const cats = ["All", ...new Set(items.map((item) => item.category))]
    return cats
  }, [items])

  // Filter items based on search query and category
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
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

  const addToCart = useCallback((item: CartItemType) => {
    setCartItems((prev) => {
      const existing = prev.find((cartItem) => cartItem.id === item.id)
      if (existing) {
        return prev.map((cartItem) =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId))
  }, [])

  const updateQuantity = useCallback(
    (itemId: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(itemId)
      } else {
        setCartItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, quantity } : item)))
      }
    },
    [removeFromCart],
  )

  const clearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const MenuItemCard = ({ item }: { item: MenuItem }) => (
    <div
      onClick={() => addToCart(item)}
      className="bg-gray-700 rounded-xl overflow-hidden hover:bg-gray-600 transition cursor-pointer group"
    >
      {/* Image */}
      <div className="relative h-32 overflow-hidden">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
            <span className="text-4xl">🍽️</span>
          </div>
        )}
        <div className="absolute top-2 right-2 bg-emerald-500 text-white px-2 py-1 rounded-lg text-sm font-bold">
          ₹{item.price.toFixed(0)}
        </div>
      </div>

      {/* Details */}
      <div className="p-3">
        <h3 className="text-white font-semibold text-base truncate">{item.name}</h3>
        <p className="text-gray-400 text-xs mt-1 truncate">{item.description || item.category}</p>
        <button className="mt-2 w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white py-1.5 rounded-lg text-sm font-medium transition">
          Add to Cart
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />

      <div className="flex flex-col lg:flex-row gap-6 p-6 max-w-7xl mx-auto">
        {/* Left Side - Menu */}
        <div className="flex-1 space-y-6">
          {/* Search & Category Filter */}
          <div className="bg-gray-800 rounded-xl p-4 backdrop-blur">
            {/* Search Box */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search items (e.g., tea, coffee, dosa)..."
                className="w-full bg-gray-700 text-white pl-10 pr-10 py-3 rounded-lg border border-gray-600 focus:border-emerald-500 focus:outline-none"
                autoFocus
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
              <h3 className="text-white font-semibold mb-3 text-sm">Categories</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg font-medium transition text-sm ${
                      selectedCategory === category
                        ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                        : "bg-gray-700 text-gray-300 hover:bg-gray-600"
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
                <h2 className="text-white font-bold text-lg">
                  {searchQuery ? `Search Results (${filteredItems.length})` : `All Items (${filteredItems.length})`}
                </h2>
              </div>
              {filteredItems.length === 0 ? (
                <div className="bg-gray-800 rounded-xl p-12 text-center text-gray-400">
                  <p className="text-lg">No items found</p>
                  <p className="text-sm mt-2">Try a different search term or category</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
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
                    <h2 className="text-white font-bold text-lg">{category}</h2>
                    <span className="bg-emerald-500 text-white text-xs px-2 py-1 rounded-full">
                      {categoryItems.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {categoryItems.map((item) => (
                      <MenuItemCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Right Side - Bill/Cart Section */}
        <div className="lg:w-96">
          <Cart
            items={cartItems}
            onRemoveItem={removeFromCart}
            onUpdateQuantity={updateQuantity}
            onClearCart={clearCart}
          />
        </div>
      </div>
    </div>
  )
}
