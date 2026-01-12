import { NextResponse } from "next/server"
import { getOrders, saveOrders, isSheetsConfigured } from "@/lib/google-sheets"
import type { Order } from "@/types"

// GET - Fetch orders from Google Sheets
export async function GET() {
  try {
    if (!isSheetsConfigured()) {
      return NextResponse.json(
        { error: "Google Sheets not configured" },
        { status: 500 }
      )
    }

    const orders = await getOrders()
    return NextResponse.json({ orders })
  } catch (error) {
    console.error("Error fetching orders:", error)
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    )
  }
}

// POST - Save orders to Google Sheets
export async function POST(request: Request) {
  try {
    if (!isSheetsConfigured()) {
      return NextResponse.json(
        { error: "Google Sheets not configured" },
        { status: 500 }
      )
    }

    const { orders }: { orders: Order[] } = await request.json()

    const success = await saveOrders(orders)

    if (success) {
      return NextResponse.json({ success: true })
    } else {
      return NextResponse.json(
        { error: "Failed to save orders" },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error("Error saving orders:", error)
    return NextResponse.json(
      { error: "Failed to save orders" },
      { status: 500 }
    )
  }
}
