"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { MenuItem, Order } from "@/types"

interface MenuContextType {
  items: MenuItem[]
  addItem: (item: MenuItem) => void
  updateItem: (id: string, item: MenuItem) => void
  deleteItem: (id: string) => void
  orders: Order[]
  addOrder: (order: Order) => void
  getOrdersByDate: (date: Date) => Order[]
  getDailyRevenue: (date: Date) => number
}

const MenuContext = createContext<MenuContextType | undefined>(undefined)

const DEFAULT_MENU_ITEMS: MenuItem[] = [
  // Hot Beverages
  { id: "1", name: "Tea", category: "Hot Beverages", price: 12, description: "Traditional Indian tea" },
  { id: "2", name: "Coffee", category: "Hot Beverages", price: 20, description: "Hot filter coffee" },
  { id: "3", name: "Horlicks", category: "Hot Beverages", price: 20, description: "Horlicks health drink" },
  { id: "4", name: "Boost", category: "Hot Beverages", price: 20, description: "Boost health drink" },
  { id: "5", name: "Chukku Coffee", category: "Hot Beverages", price: 15, description: "Dry ginger coffee" },

  // Fresh Lime & Cool Drinks
  { id: "6", name: "Lime Juice", category: "Fresh Lime & Cool Drinks", price: 20, description: "Fresh lime juice" },
  { id: "7", name: "Mint Lime", category: "Fresh Lime & Cool Drinks", price: 25, description: "Mint flavored lime juice" },
  { id: "8", name: "Grape Lime", category: "Fresh Lime & Cool Drinks", price: 25, description: "Grape lime juice" },
  { id: "9", name: "Pineapple Lime", category: "Fresh Lime & Cool Drinks", price: 25, description: "Pineapple lime juice" },

  // Fresh Fruit Juices
  { id: "10", name: "Grape Juice", category: "Fresh Fruit Juices", price: 50, description: "Fresh grape juice" },
  { id: "11", name: "Pineapple Juice", category: "Fresh Fruit Juices", price: 50, description: "Fresh pineapple juice" },
  { id: "12", name: "Orange Juice", category: "Fresh Fruit Juices", price: 50, description: "Fresh orange juice" },
  { id: "13", name: "Coconut Shake", category: "Fresh Fruit Juices", price: 70, description: "Coconut milk shake" },
  { id: "14", name: "Chikku Shake", category: "Fresh Fruit Juices", price: 70, description: "Chikku (Sapota) shake" },
  { id: "15", name: "Butter Fruit Juice", category: "Fresh Fruit Juices", price: 70, description: "Avocado juice" },
  { id: "16", name: "Apple Juice", category: "Fresh Fruit Juices", price: 70, description: "Fresh apple juice" },
  { id: "17", name: "Anaar Juice", category: "Fresh Fruit Juices", price: 70, description: "Pomegranate juice" },
  { id: "18", name: "Saudi Apple Juice", category: "Fresh Fruit Juices", price: 70, description: "Saudi apple juice" },
  { id: "19", name: "Papaya Juice", category: "Fresh Fruit Juices", price: 70, description: "Fresh papaya juice" },

  // Sarbath & Soda
  { id: "20", name: "Sarbath", category: "Sarbath & Soda", price: 20, description: "Traditional sarbath" },
  { id: "21", name: "Soda Sarbath", category: "Sarbath & Soda", price: 20, description: "Soda mixed sarbath" },
  { id: "22", name: "Lime Soda", category: "Sarbath & Soda", price: 15, description: "Fresh lime soda" },
  { id: "23", name: "Jeeraka Soda", category: "Sarbath & Soda", price: 10, description: "Cumin soda" },
  { id: "24", name: "Soft Drinks (Small)", category: "Sarbath & Soda", price: 10, description: "Soft drink 250ml" },
  { id: "25", name: "Soft Drinks (Medium)", category: "Sarbath & Soda", price: 20, description: "Soft drink 500ml" },
  { id: "26", name: "Soft Drinks (Large)", category: "Sarbath & Soda", price: 25, description: "Soft drink 750ml" },

  // Kerala Snacks (₹12 each)
  { id: "27", name: "Samosa", category: "Kerala Snacks", price: 12, description: "Crispy samosa" },
  { id: "28", name: "Pazham Pori", category: "Kerala Snacks", price: 12, description: "Pazham pori" },
  { id: "29", name: "Egg Bajji", category: "Kerala Snacks", price: 12, description: "Egg bajji" },
  { id: "30", name: "Chilli Bajji", category: "Kerala Snacks", price: 12, description: "Chilli bajji" },
  { id: "31", name: "Neyy Vada", category: "Kerala Snacks", price: 12, description: "Ghee vada" },
  { id: "32", name: "Paal Cake", category: "Kerala Snacks", price: 12, description: "Paal cake" },
  { id: "33", name: "Ilayada", category: "Kerala Snacks", price: 12, description: "Ilayada" },
  { id: "34", name: "Omaniyappam", category: "Kerala Snacks", price: 12, description: "Omaniyappam" },
  { id: "35", name: "Egg Masala", category: "Kerala Snacks", price: 12, description: "Egg masala" },
  { id: "36", name: "Uzhunnu Vada", category: "Kerala Snacks", price: 12, description: "Uzhunnu vada" },
  { id: "37", name: "Vada", category: "Kerala Snacks", price: 12, description: "Medu vada" },

  // Other Snacks & Fast Food
  { id: "38", name: "Kadalai Mittai", category: "Other Snacks & Fast Food", price: 15, description: "Peanut candy" },
  { id: "39", name: "Kesari", category: "Other Snacks & Fast Food", price: 15, description: "Sweet kesari" },
  { id: "40", name: "Pocket Shawarma (Veg)", category: "Other Snacks & Fast Food", price: 20, description: "Veg pocket shawarma" },
  { id: "41", name: "Pocket Shawarma (Non-Veg)", category: "Other Snacks & Fast Food", price: 30, description: "Chicken pocket shawarma" },
  { id: "42", name: "Thurakkal Appam", category: "Other Snacks & Fast Food", price: 15, description: "Thurakkal appam" },
  { id: "43", name: "Kadal Mutta", category: "Other Snacks & Fast Food", price: 20, description: "Quail egg" },
  { id: "44", name: "Chicken Wings", category: "Other Snacks & Fast Food", price: 30, description: "Chicken wings" },
  { id: "45", name: "Chicken Pokka Vada", category: "Other Snacks & Fast Food", price: 30, description: "Chicken pokka vada" },
  { id: "46", name: "Elanji", category: "Other Snacks & Fast Food", price: 20, description: "Elanji" },
  { id: "47", name: "Burger", category: "Other Snacks & Fast Food", price: 60, description: "Chicken burger" },
  { id: "48", name: "Sandwich", category: "Other Snacks & Fast Food", price: 30, description: "Veg sandwich" },
  { id: "49", name: "Nuggets", category: "Other Snacks & Fast Food", price: 25, description: "Chicken nuggets" },
  { id: "50", name: "Chicken Roll", category: "Other Snacks & Fast Food", price: 20, description: "Chicken roll" },
  { id: "51", name: "Puffs", category: "Other Snacks & Fast Food", price: 20, description: "Vegetable puffs" },
]

export const MenuProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<MenuItem[]>(DEFAULT_MENU_ITEMS)
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load data from Google Sheets on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        // Load menu items
        const menuResponse = await fetch("/api/menu")
        if (menuResponse.ok) {
          const menuData = await menuResponse.json()
          if (menuData.items && menuData.items.length > 0) {
            setItems(menuData.items)
          }
        }

        // Load orders
        const ordersResponse = await fetch("/api/orders")
        if (ordersResponse.ok) {
          const ordersData = await ordersResponse.json()
          if (ordersData.orders) {
            const ordersWithDates = ordersData.orders.map((order: Order) => ({
              ...order,
              timestamp: new Date(order.timestamp),
            }))
            setOrders(ordersWithDates)
          }
        }
      } catch (error) {
        console.error("Failed to load data from Google Sheets:", error)
      } finally {
        setIsLoaded(true)
      }
    }

    loadData()
  }, [])

  // Save menu items to Google Sheets whenever they change
  useEffect(() => {
    if (!isLoaded) return // Don't save during initial load

    const saveMenuItems = async () => {
      try {
        await fetch("/api/menu", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items }),
        })
      } catch (error) {
        console.error("Failed to save menu items to Google Sheets:", error)
      }
    }

    saveMenuItems()
  }, [items, isLoaded])

  // Save orders to Google Sheets whenever they change
  useEffect(() => {
    if (!isLoaded) return // Don't save during initial load

    const saveOrders = async () => {
      try {
        await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orders }),
        })
      } catch (error) {
        console.error("Failed to save orders to Google Sheets:", error)
      }
    }

    saveOrders()
  }, [orders, isLoaded])

  const addItem = (item: MenuItem) => {
    const newItems = [...items, { ...item, id: Date.now().toString() }]
    setItems(newItems)
  }

  const updateItem = (id: string, updatedItem: MenuItem) => {
    const newItems = items.map((item) => (item.id === id ? updatedItem : item))
    setItems(newItems)
  }

  const deleteItem = (id: string) => {
    const newItems = items.filter((item) => item.id !== id)
    setItems(newItems)
  }

  const addOrder = (order: Order) => {
    const newOrders = [...orders, order]
    setOrders(newOrders)
  }

  const getOrdersByDate = (date: Date) => {
    return orders.filter((order) => {
      const orderDate = new Date(order.timestamp)
      return (
        orderDate.getFullYear() === date.getFullYear() &&
        orderDate.getMonth() === date.getMonth() &&
        orderDate.getDate() === date.getDate()
      )
    })
  }

  const getDailyRevenue = (date: Date) => {
    const dailyOrders = getOrdersByDate(date)
    return dailyOrders.reduce((sum, order) => sum + order.total, 0)
  }

  return (
    <MenuContext.Provider
      value={{
        items,
        addItem,
        updateItem,
        deleteItem,
        orders,
        addOrder,
        getOrdersByDate,
        getDailyRevenue,
      }}
    >
      {children}
    </MenuContext.Provider>
  )
}

export const useMenu = () => {
  const context = useContext(MenuContext)
  if (!context) {
    throw new Error("useMenu must be used within MenuProvider")
  }
  return context
}
