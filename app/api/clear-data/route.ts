import { NextResponse } from "next/server"
import { clearAllData } from "@/lib/google-sheets"

export async function POST() {
  try {
    const success = await clearAllData()

    if (success) {
      return NextResponse.json({ success: true, message: "All data cleared successfully" })
    } else {
      return NextResponse.json(
        { error: "Failed to clear data" },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error("Error clearing data:", error)
    return NextResponse.json(
      { error: "Failed to clear data" },
      { status: 500 }
    )
  }
}
