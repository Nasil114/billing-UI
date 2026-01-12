import { google } from "googleapis"
import type { MenuItem, Order } from "@/types"

// Initialize Google Sheets client
const initSheetsClient = () => {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    })

    return google.sheets({ version: "v4", auth })
  } catch (error) {
    console.error("Failed to initialize Google Sheets client:", error)
    throw error
  }
}

const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID

// Menu Items Sheet Operations
export async function getMenuItems(): Promise<MenuItem[]> {
  try {
    const sheets = initSheetsClient()

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: "MenuItems!A2:F", // Skip header row
    })

    const rows = response.data.values || []

    return rows.map((row) => ({
      id: row[0] || "",
      name: row[1] || "",
      category: row[2] || "",
      price: parseFloat(row[3]) || 0,
      description: row[4] || "",
      image: row[5] || "",
    }))
  } catch (error) {
    console.error("Error reading menu items from Sheets:", error)
    return []
  }
}

export async function saveMenuItems(items: MenuItem[]): Promise<boolean> {
  try {
    const sheets = initSheetsClient()

    // Prepare data with headers
    const values = [
      ["ID", "Name", "Category", "Price", "Description", "Image URL"],
      ...items.map((item) => [
        item.id,
        item.name,
        item.category,
        item.price,
        item.description || "",
        item.image || "",
      ]),
    ]

    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: "MenuItems!A1",
      valueInputOption: "RAW",
      requestBody: { values },
    })

    console.log("Menu items saved to Google Sheets")
    return true
  } catch (error) {
    console.error("Error saving menu items to Sheets:", error)
    return false
  }
}

// Orders Sheet Operations
export async function getOrders(): Promise<Order[]> {
  try {
    const sheets = initSheetsClient()

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: "Orders!A2:E", // Skip header row
    })

    const rows = response.data.values || []

    return rows.map((row) => ({
      id: row[0] || "",
      items: JSON.parse(row[1] || "[]"),
      total: parseFloat(row[2]) || 0,
      timestamp: new Date(row[3] || Date.now()),
      paymentMethod: row[4] || "cash",
    }))
  } catch (error) {
    console.error("Error reading orders from Sheets:", error)
    return []
  }
}

export async function saveOrders(orders: Order[]): Promise<boolean> {
  try {
    const sheets = initSheetsClient()

    // Prepare data with headers
    const values = [
      ["ID", "Items (JSON)", "Total", "Timestamp", "Payment Method"],
      ...orders.map((order) => [
        order.id,
        JSON.stringify(order.items),
        order.total,
        order.timestamp instanceof Date
          ? order.timestamp.toISOString()
          : new Date(order.timestamp).toISOString(),
        order.paymentMethod || "cash",
      ]),
    ]

    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: "Orders!A1",
      valueInputOption: "RAW",
      requestBody: { values },
    })

    console.log("Orders saved to Google Sheets")
    return true
  } catch (error) {
    console.error("Error saving orders to Sheets:", error)
    return false
  }
}

// Initialize spreadsheet with sheets if they don't exist
export async function initializeSpreadsheet(): Promise<boolean> {
  try {
    const sheets = initSheetsClient()

    // Get existing sheets
    const spreadsheet = await sheets.spreadsheets.get({
      spreadsheetId: SPREADSHEET_ID,
    })

    const existingSheets = spreadsheet.data.sheets?.map((s) => s.properties?.title) || []

    const requests = []

    // Add MenuItems sheet if it doesn't exist
    if (!existingSheets.includes("MenuItems")) {
      requests.push({
        addSheet: {
          properties: {
            title: "MenuItems",
          },
        },
      })
    }

    // Add Orders sheet if it doesn't exist
    if (!existingSheets.includes("Orders")) {
      requests.push({
        addSheet: {
          properties: {
            title: "Orders",
          },
        },
      })
    }

    if (requests.length > 0) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId: SPREADSHEET_ID,
        requestBody: { requests },
      })
      console.log("Initialized spreadsheet with MenuItems and Orders sheets")
    }

    return true
  } catch (error) {
    console.error("Error initializing spreadsheet:", error)
    return false
  }
}

// Check if Google Sheets is configured
export function isSheetsConfigured(): boolean {
  return !!(
    process.env.GOOGLE_CLIENT_EMAIL &&
    process.env.GOOGLE_PRIVATE_KEY &&
    process.env.GOOGLE_SPREADSHEET_ID
  )
}

// Clear all data from sheets
export async function clearAllData(): Promise<boolean> {
  try {
    const sheets = initSheetsClient()

    // Clear MenuItems sheet (keep header)
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: "MenuItems!A2:F",
      requestBody: { values: [] },
    })

    // Clear Orders sheet (keep header)
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: "Orders!A2:E",
      requestBody: { values: [] },
    })

    console.log("All data cleared from Google Sheets")
    return true
  } catch (error) {
    console.error("Error clearing data from Sheets:", error)
    return false
  }
}
