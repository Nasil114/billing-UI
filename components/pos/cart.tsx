"use client"

import { useRef } from "react"
import type { CartItem } from "@/types"
import { Trash2, ShoppingCart, Send, Printer } from "lucide-react"
import { useMenu } from "@/context/menu-context"

interface CartProps {
  items: CartItem[]
  onRemoveItem: (itemId: string) => void
  onUpdateQuantity: (itemId: string, quantity: number) => void
  onClearCart: () => void
}

export default function Cart({ items, onRemoveItem, onUpdateQuantity, onClearCart }: CartProps) {
  const { addOrder } = useMenu()
  const checkoutInProgress = useRef(false)

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  const handleQuantityChange = (itemId: string, value: string) => {
    const numValue = parseInt(value, 10)
    if (!isNaN(numValue) && numValue > 0) {
      onUpdateQuantity(itemId, numValue)
    } else if (value === "" || value === "0") {
      // Allow empty or zero temporarily (user is typing)
      return
    }
  }

  const handlePrint = () => {
    if (items.length === 0) return

    const printWindow = window.open("", "", "width=300,height=600")
    if (!printWindow) return

    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Bill - Kodangade Cafe</title>
          <style>
            body {
              font-family: 'Courier New', monospace;
              width: 280px;
              margin: 0;
              padding: 10px;
            }
            .header {
              text-align: center;
              border-bottom: 2px dashed #000;
              padding-bottom: 10px;
              margin-bottom: 10px;
            }
            .header h1 {
              margin: 0;
              font-size: 20px;
            }
            .header p {
              margin: 5px 0;
              font-size: 12px;
            }
            .items {
              margin: 10px 0;
            }
            .item {
              display: flex;
              justify-content: space-between;
              margin: 5px 0;
              font-size: 14px;
            }
            .item-name {
              flex: 1;
            }
            .item-qty {
              width: 30px;
              text-align: center;
            }
            .item-price {
              width: 60px;
              text-align: right;
            }
            .total-section {
              border-top: 2px dashed #000;
              margin-top: 10px;
              padding-top: 10px;
            }
            .total {
              display: flex;
              justify-content: space-between;
              font-size: 16px;
              font-weight: bold;
              margin: 5px 0;
            }
            .footer {
              text-align: center;
              margin-top: 15px;
              padding-top: 10px;
              border-top: 2px dashed #000;
              font-size: 12px;
            }
            @media print {
              body { padding: 0; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>KODANGADE CAFE</h1>
            <p>Date: ${new Date().toLocaleDateString()}</p>
            <p>Time: ${new Date().toLocaleTimeString()}</p>
            <p>Bill #: ${Date.now().toString().slice(-6)}</p>
          </div>

          <div class="items">
            ${items
              .map(
                (item) => `
              <div class="item">
                <span class="item-name">${item.name}</span>
                <span class="item-qty">x${item.quantity}</span>
                <span class="item-price">₹${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            `,
              )
              .join("")}
          </div>

          <div class="total-section">
            <div class="total">
              <span>TOTAL:</span>
              <span>₹${total.toFixed(2)}</span>
            </div>
          </div>

          <div class="footer">
            <p>Thank you for visiting!</p>
            <p>Please visit again</p>
          </div>
        </body>
      </html>
    `

    printWindow.document.write(printContent)
    printWindow.document.close()
    printWindow.focus()
    setTimeout(() => {
      printWindow.print()
      printWindow.close()
    }, 250)
  }

  const handleCheckout = () => {
    if (checkoutInProgress.current || items.length === 0) return

    checkoutInProgress.current = true

    const newOrder = {
      id: Date.now().toString(),
      items: items,
      total: total,
      timestamp: new Date(),
      paymentMethod: "cash",
    }

    addOrder(newOrder)

    alert(`Order confirmed! Total: ₹${total.toFixed(2)}`)
    onClearCart()

    checkoutInProgress.current = false
  }

  return (
    <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden sticky top-6 h-fit">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4">
        <div className="flex items-center gap-3 mb-2">
          <ShoppingCart className="w-5 h-5" />
          <h2 className="text-xl font-bold">Bill</h2>
        </div>
        <p className="text-blue-100 text-sm">{itemCount} items</p>
      </div>

      {/* Items */}
      <div className="max-h-96 overflow-y-auto">
        {items.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Your cart is empty</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-700">
            {items.map((item) => (
              <div key={item.id} className="p-4 hover:bg-gray-700 transition">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-white font-semibold">{item.name}</h4>
                    <p className="text-blue-400 text-sm">₹{item.price.toFixed(2)} each</p>
                  </div>
                  <button onClick={() => onRemoveItem(item.id)} className="text-red-400 hover:text-red-300 transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    className="bg-gray-600 hover:bg-gray-500 text-white w-7 h-7 rounded text-sm transition"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                    onBlur={(e) => {
                      // If empty or invalid on blur, reset to 1
                      if (!e.target.value || parseInt(e.target.value) < 1) {
                        onUpdateQuantity(item.id, 1)
                      }
                    }}
                    className="flex-1 text-center text-white font-semibold bg-gray-700 border border-gray-600 rounded px-2 py-1 w-16 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="bg-gray-600 hover:bg-gray-500 text-white w-7 h-7 rounded text-sm transition"
                  >
                    +
                  </button>
                  <span className="text-right text-blue-400 font-semibold min-w-16">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      {items.length > 0 && (
        <div className="bg-gray-700 border-t border-gray-600 p-4 space-y-3">
          <div className="flex justify-between items-center text-lg">
            <span className="text-gray-300 font-semibold">Total:</span>
            <span className="text-2xl font-bold text-blue-400">₹{total.toFixed(2)}</span>
          </div>

          <div className="space-y-2">
            <button
              onClick={handlePrint}
              className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
            >
              <Printer className="w-5 h-5" />
              Print Bill
            </button>
            <button
              onClick={handleCheckout}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Checkout
            </button>
            <button
              onClick={onClearCart}
              className="w-full bg-gray-600 hover:bg-gray-500 text-white py-2 rounded-lg font-medium transition"
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
