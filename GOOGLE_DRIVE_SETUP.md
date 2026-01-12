# Google Drive Integration Setup Guide

This guide will help you set up Google Drive as the database for your Kodangade Cafe billing application.

## Step 1: Google Cloud Console Setup

### 1.1 Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" → "New Project"
3. Name it "Kodangade Cafe" or similar
4. Click "Create"

### 1.2 Enable Google Drive API

1. In your project, go to "APIs & Services" → "Library"
2. Search for "Google Drive API"
3. Click on it and click "Enable"

### 1.3 Create Service Account (Recommended for Server-Side)

1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "Service Account"
3. Name it "kodangade-cafe-service"
4. Click "Create and Continue"
5. Grant role: "Editor" or "Owner"
6. Click "Done"

### 1.4 Generate Service Account Key

1. Click on the created service account
2. Go to "Keys" tab
3. Click "Add Key" → "Create new key"
4. Choose "JSON" format
5. Click "Create"
6. **IMPORTANT:** Save this JSON file securely - you'll need it!

### 1.5 Create Google Drive Folder

1. Go to [Google Drive](https://drive.google.com/)
2. Create a new folder named "Kodangade Cafe Data"
3. Right-click the folder → "Share"
4. Add the service account email (from the JSON file: `client_email`)
5. Give it "Editor" access
6. Copy the folder ID from the URL:
   - URL: `https://drive.google.com/drive/folders/FOLDER_ID_HERE`
   - The `FOLDER_ID_HERE` part is what you need

## Step 2: Install Dependencies

```bash
pnpm install googleapis
```

## Step 3: Environment Variables

Create a `.env.local` file in the project root:

```env
# Google Drive Configuration
GOOGLE_DRIVE_FOLDER_ID=your_folder_id_here

# Service Account Credentials (from the JSON file)
GOOGLE_CLIENT_EMAIL=your-service-account@project-id.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n"
```

**Important Notes:**
- Replace `your_folder_id_here` with your actual folder ID
- The private key must include `\n` for newlines
- Keep quotes around the private key
- **NEVER** commit `.env.local` to git (it's already in .gitignore)

## Step 4: File Structure

The app will create two files in your Google Drive folder:
- `menu-items.json` - Stores all menu items
- `orders.json` - Stores all orders

## Step 5: Deploy to Vercel

1. Push your code to GitHub
2. Import to Vercel
3. Add environment variables in Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.local`
   - Make sure to select all environments (Production, Preview, Development)

## Alternative: OAuth 2.0 (For User Authentication)

If you want users to authenticate with their own Google accounts:

1. In Google Cloud Console → "Credentials"
2. Click "Create Credentials" → "OAuth client ID"
3. Application type: "Web application"
4. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback` (development)
   - `https://your-domain.vercel.app/api/auth/callback` (production)
5. Save the Client ID and Client Secret

## Security Best Practices

1. **Never expose credentials in client-side code**
2. **Use environment variables for all sensitive data**
3. **Limit service account permissions to only what's needed**
4. **Regularly rotate credentials**
5. **Use Vercel's secret management**

## Troubleshooting

### Error: "Access Denied"
- Make sure the service account email has access to the folder
- Check if the folder ID is correct

### Error: "Invalid Credentials"
- Verify the private key format includes `\n` for newlines
- Check that the client email matches the service account

### Error: "API not enabled"
- Ensure Google Drive API is enabled in your project
- Wait a few minutes after enabling (can take time to propagate)

## Cost

Google Drive API is **FREE** with generous limits:
- 1 billion queries per day
- 20,000 queries per 100 seconds per user
- Perfect for a small cafe business!

## Next Steps

After setup, the app will:
1. Automatically create the JSON files in Google Drive
2. Save data on every change
3. Load data on startup
4. Work offline (falls back to localStorage)

Your data will be accessible from any device with internet access!
