"use client"

import { useState } from "react"
import type { MenuItem } from "@/types"
import { Edit2, Trash2 } from "lucide-react"
import { useMenu } from "@/context/menu-context"
import EditMenuModal from "./edit-menu-modal"

interface MenuItemRowProps {
  item: MenuItem
}

export default function MenuItemRow({ item }: MenuItemRowProps) {
  const { deleteItem } = useMenu()
  const [showEditModal, setShowEditModal] = useState(false)

  return (
    <>
      <tr className="border-b border-gray-700 hover:bg-gray-700 transition">
        <td className="py-4 px-4 text-white font-semibold">{item.name}</td>
        <td className="py-4 px-4 text-gray-300">
          <span className="bg-blue-600 bg-opacity-50 text-blue-200 px-3 py-1 rounded-full text-xs font-medium">
            {item.category}
          </span>
        </td>
        <td className="py-4 px-4 text-emerald-400 font-semibold text-lg">₹{item.price.toFixed(2)}</td>
        <td className="py-4 px-4 text-gray-400 text-sm max-w-xs truncate">{item.description || "—"}</td>
        <td className="py-4 px-4 text-right">
          <div className="flex gap-2 justify-end">
            <button
              onClick={() => setShowEditModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition flex items-center gap-1"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => deleteItem(item.id)}
              className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition flex items-center gap-1"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </td>
      </tr>

      {showEditModal && <EditMenuModal item={item} onClose={() => setShowEditModal(false)} />}
    </>
  )
}
