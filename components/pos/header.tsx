import Link from "next/link"
import { Menu, ArrowLeft } from "lucide-react"

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Kodangade Cafe</h1>
          <p className="text-blue-100 text-sm mt-1">POS Interface</p>
        </div>

        <div className="flex gap-3">
          <Link href="/admin">
            <button className="flex items-center gap-2 bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50 transition">
              <Menu className="w-5 h-5" />
              Admin
            </button>
          </Link>
          <Link href="/">
            <button className="flex items-center gap-2 bg-blue-500 hover:bg-blue-400 px-4 py-2 rounded-lg transition">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </div>
    </header>
  )
}
