"use client"

import { useState } from "react"
import { useMenu } from "@/context/menu-context"
import AdminHeader from "@/components/admin/admin-header"
import MenuList from "@/components/admin/menu-list"
import AddMenuModal from "@/components/admin/add-menu-modal"
import Analytics from "@/components/admin/analytics"

export default function AdminPage() {
  const { items } = useMenu()
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <AdminHeader onAddClick={() => setShowModal(true)} />

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Analytics Section */}
        <Analytics items={items} />

        {/* Menu Management Section */}
        <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-white mb-6">Menu Items Management</h2>
          <MenuList items={items} />
        </div>
      </div>

      {/* Add Menu Modal */}
      {showModal && <AddMenuModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
