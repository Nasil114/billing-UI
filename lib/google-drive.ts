import { google } from "googleapis"

// Initialize Google Drive client
const initDriveClient = () => {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/drive.file"],
    })

    return google.drive({ version: "v3", auth })
  } catch (error) {
    console.error("Failed to initialize Google Drive client:", error)
    throw error
  }
}

const FOLDER_ID = process.env.GOOGLE_DRIVE_FOLDER_ID

// Find a file by name in the folder
async function findFile(drive: any, fileName: string): Promise<string | null> {
  try {
    const response = await drive.files.list({
      q: `name='${fileName}' and '${FOLDER_ID}' in parents and trashed=false`,
      fields: "files(id, name)",
      spaces: "drive",
    })

    if (response.data.files && response.data.files.length > 0) {
      return response.data.files[0].id
    }
    return null
  } catch (error) {
    console.error(`Error finding file ${fileName}:`, error)
    return null
  }
}

// Read file content from Google Drive
export async function readFromDrive(fileName: string): Promise<any> {
  try {
    const drive = initDriveClient()
    const fileId = await findFile(drive, fileName)

    if (!fileId) {
      console.log(`File ${fileName} not found, will create on first save`)
      return null
    }

    const response = await drive.files.get({
      fileId: fileId,
      alt: "media",
    })

    return response.data
  } catch (error) {
    console.error(`Error reading from Drive (${fileName}):`, error)
    return null
  }
}

// Write file content to Google Drive
export async function writeToDrive(fileName: string, data: any): Promise<boolean> {
  try {
    const drive = initDriveClient()
    const content = JSON.stringify(data, null, 2)
    const fileId = await findFile(drive, fileName)

    if (fileId) {
      // Update existing file
      await drive.files.update({
        fileId: fileId,
        media: {
          mimeType: "application/json",
          body: content,
        },
      })
      console.log(`Updated ${fileName} in Google Drive`)
    } else {
      // Create new file
      await drive.files.create({
        requestBody: {
          name: fileName,
          mimeType: "application/json",
          parents: [FOLDER_ID!],
        },
        media: {
          mimeType: "application/json",
          body: content,
        },
      })
      console.log(`Created ${fileName} in Google Drive`)
    }

    return true
  } catch (error) {
    console.error(`Error writing to Drive (${fileName}):`, error)
    return false
  }
}

// Check if Google Drive is configured
export function isDriveConfigured(): boolean {
  return !!(
    process.env.GOOGLE_CLIENT_EMAIL &&
    process.env.GOOGLE_PRIVATE_KEY &&
    process.env.GOOGLE_DRIVE_FOLDER_ID
  )
}
