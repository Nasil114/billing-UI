# Google Sheets Database Setup Guide

This guide will help you set up Google Sheets as the database for your Kodangade Cafe billing application.

## Why Google Sheets?

✅ **Easy to View** - See your data in a familiar spreadsheet format
✅ **Easy to Edit** - Manually edit prices, items, or fix data directly
✅ **Free** - No cost for API usage (within generous limits)
✅ **Accessible** - Access your data from anywhere
✅ **Backup** - Automatic version history in Google Sheets

## Step 1: Google Cloud Console Setup

### 1.1 Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" → "New Project"
3. Name it "Kodangade Cafe"
4. Click "Create"

### 1.2 Enable Google Sheets API

1. In your project, go to "APIs & Services" → "Library"
2. Search for "Google Sheets API"
3. Click on it and click "Enable"

### 1.3 Create Service Account

1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "Service Account"
3. Name it "kodangade-cafe-service"
4. Click "Create and Continue"
5. Grant role: "Editor"
6. Click "Done"

### 1.4 Generate Service Account Key

1. Click on the created service account
2. Go to "Keys" tab
3. Click "Add Key" → "Create new key"
4. Choose "JSON" format
5. Click "Create"
6. **IMPORTANT:** Save this JSON file - you'll need these values:
   - `client_email`
   - `private_key`

## Step 2: Create Google Spreadsheet

### 2.1 Create New Spreadsheet

1. Go to [Google Sheets](https://sheets.google.com/)
2. Click "Blank" to create a new spreadsheet
3. Rename it to "Kodangade Cafe Database"

### 2.2 Create MenuItems Sheet

1. Rename "Sheet1" to "MenuItems"
2. Add headers in Row 1:
   - A1: `ID`
   - B1: `Name`
   - C1: `Category`
   - D1: `Price`
   - E1: `Description`
   - F1: `Image URL`

### 2.3 Create Orders Sheet

1. Click the "+" button to add a new sheet
2. Name it "Orders"
3. Add headers in Row 1:
   - A1: `ID`
   - B1: `Items (JSON)`
   - C1: `Total`
   - D1: `Timestamp`
   - E1: `Payment Method`

### 2.4 Share with Service Account

1. Click "Share" button in top-right
2. Paste the service account email (from the JSON file: `client_email`)
3. Give it "Editor" access
4. Click "Send"

### 2.5 Get Spreadsheet ID

From the URL of your spreadsheet:
```
https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_HERE/edit
```
Copy the `SPREADSHEET_ID_HERE` part

## Step 3: Configure Environment Variables

### For Local Development

1. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

2. Edit `.env.local` with your actual values:
```env
GOOGLE_SPREADSHEET_ID=your_actual_spreadsheet_id
GOOGLE_CLIENT_EMAIL=your-service-account@project-id.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour actual private key\n-----END PRIVATE KEY-----\n"
```

**Important:**
- The private key must include `\n` for newlines
- Keep the quotes around the private key
- Never commit `.env.local` to git

## Step 4: Deploy to Vercel

### 4.1 Push to GitHub

```bash
git add .
git commit -m "Add Google Sheets integration"
git push
```

### 4.2 Deploy to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/)
2. Click "Import Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js

### 4.3 Add Environment Variables in Vercel

1. Go to your project in Vercel
2. Click "Settings" → "Environment Variables"
3. Add these variables:
   - `GOOGLE_SPREADSHEET_ID`
   - `GOOGLE_CLIENT_EMAIL`
   - `GOOGLE_PRIVATE_KEY`
4. Select all environments (Production, Preview, Development)
5. Click "Save"

### 4.4 Redeploy

1. Go to "Deployments"
2. Click "Redeploy" on the latest deployment
3. Your app will now use Google Sheets!

## Step 5: Test the Integration

1. Open your deployed app
2. Go to Admin panel
3. Add a new menu item
4. Check your Google Sheets - you should see the new item!
5. Try creating an order in POS
6. Check the Orders sheet - order should appear!

## Data Format Examples

### MenuItems Sheet
| ID | Name | Category | Price | Description | Image URL |
|----|------|----------|-------|-------------|-----------|
| 1 | Tea | Hot Beverages | 20 | Traditional Indian tea | https://... |
| 2 | Dosa | Kerala Dishes | 40 | Crispy rice crepe | https://... |

### Orders Sheet
| ID | Items (JSON) | Total | Timestamp | Payment Method |
|----|--------------|-------|-----------|----------------|
| 1737... | [{"id":"1","name":"Tea",...}] | 40 | 2026-01-10T10:30:00Z | cash |

## Features

✅ **Auto-Sync** - Data automatically syncs to Google Sheets
✅ **Fallback** - Uses localStorage if Sheets unavailable
✅ **Real-time** - Changes appear instantly in spreadsheet
✅ **Manual Edits** - Edit directly in Sheets, reload app to see changes

## Cost

**100% FREE** with generous limits:
- Read requests: 100 per 100 seconds per user
- Write requests: 100 per 100 seconds per user
- Perfect for a cafe business!

## Troubleshooting

### Error: "Google Sheets not configured"
- Check all three environment variables are set
- Verify the spreadsheet ID is correct
- Make sure to redeploy after adding variables in Vercel

### Error: "Access Denied"
- Share the spreadsheet with the service account email
- Give "Editor" permissions
- Wait a minute after sharing

### Error: "Invalid Credentials"
- Check the private key format
- Ensure `\n` is preserved for newlines
- Verify client_email matches service account

### Data Not Appearing
- Check browser console for errors
- Verify sheet names are exactly "MenuItems" and "Orders"
- Make sure headers are in Row 1

## Security

✅ Service account has limited access (only to your spreadsheet)
✅ Credentials stored securely in Vercel
✅ Never exposed to client-side code
✅ API routes handle all Google Sheets communication

## Backup & Export

Your data is automatically backed up in Google Sheets with:
- Version history (File → Version history)
- Download as Excel/CSV anytime
- Easy migration to other databases

## Next Steps

After setup:
1. Your menu items and orders will persist in Google Sheets
2. View/edit data anytime at sheets.google.com
3. Access from any device with internet
4. Share read-only access with others if needed

Enjoy your Google Sheets-powered billing system! 🎉
