# Billing App UI

A modern restaurant/cafe Point of Sale (POS) system and Admin Dashboard built with Next.js, React, and TypeScript.

## Features

### POS System
- Browse menu items by category (Beverages, Pastries, Desserts, Food)
- Add items to shopping cart
- Adjust item quantities
- Remove items from cart
- View order total
- Checkout and process orders

### Admin Dashboard
- View analytics and statistics
  - Total menu items
  - Number of categories
  - Average item price
  - Total inventory value
- Manage menu items (Add, Edit, Delete)
- View order history
- Real-time stats updates

## Tech Stack

- **Framework**: Next.js 16.0.10 (App Router)
- **Runtime**: React 19.2.0
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4.1.9
- **UI Components**: Radix UI + shadcn/ui
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts
- **Icons**: Lucide React
- **Package Manager**: pnpm

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js**: v18.0.0 or higher (tested with v24.7.0)
- **pnpm**: v8.0.0 or higher

To install pnpm globally:
```bash
npm install -g pnpm
```

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Run Development Server

```bash
pnpm dev
```

The application will start on [http://localhost:3000](http://localhost:3000)

### 3. Access the Application

- **Home Page**: [http://localhost:3000](http://localhost:3000)
- **POS System**: [http://localhost:3000/pos](http://localhost:3000/pos)
- **Admin Dashboard**: [http://localhost:3000/admin](http://localhost:3000/admin)

## Available Scripts

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linting
pnpm lint
```

## Project Structure

```
/app                 # Next.js App Router pages
  /admin            # Admin Dashboard page & layout
  /pos              # POS System page & layout
  /page.tsx         # Home page
  /layout.tsx       # Root layout

/components         # React components
  /admin            # Admin-specific components
  /pos              # POS-specific components
  /ui               # Reusable UI components (shadcn/ui)

/context            # React Context
  /menu-context.tsx # Menu & orders state management

/hooks              # Custom React hooks
  /use-toast.ts     # Toast notifications
  /use-mobile.ts    # Mobile detection

/lib                # Utilities
  /utils.ts         # Helper functions

/types              # TypeScript interfaces
  /index.ts         # Type definitions

/styles             # CSS
  /globals.css      # Global styles & Tailwind

/public             # Static assets
```

## Data Persistence

The application supports **multiple storage options**:

### 1. **Google Sheets** (Recommended for Production)
- ✅ Store data in Google Sheets
- ✅ Easy to view and edit manually
- ✅ Free and accessible from anywhere
- ✅ Perfect for Vercel deployment
- 📖 See [GOOGLE_SHEETS_SETUP.md](GOOGLE_SHEETS_SETUP.md) for detailed setup

### 2. **LocalStorage** (Default - Development)
- ✅ Stores data in browser
- ✅ Persists across page refreshes
- ⚠️ Device-specific (doesn't sync across devices)
- ⚠️ Used as fallback if Google Sheets not configured

### Default Menu Items

The app comes with 20 Kerala cafe menu items:
- Hot Beverages: Tea (₹20), Coffee (₹30), Boost (₹40), Horlicks (₹40)
- Juices: Watermelon (₹50), Carrot (₹45), Chikoo (₹55)
- Shakes: Mango (₹60), Banana (₹55), Chocolate (₹65)
- Kerala Dishes: Idli (₹30), Dosa (₹40), Appam (₹35), Puttu (₹40), Kerala Meals (₹120), Fish Curry Meals (₹150), Chicken Curry Meals (₹140), Beef Fry (₹180), Parotta (₹15)

## Deployment

### Vercel (Recommended)

This application is optimized for Vercel deployment:

1. Push your code to a Git repository (GitHub, GitLab, Bitbucket)
2. Import the project in [Vercel Dashboard](https://vercel.com)
3. Vercel will auto-detect Next.js and deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Other Platforms

The app can also be deployed to:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Any Node.js hosting service

## Development

### Adding New Features

1. **Menu Items**: Modify the default items in [context/menu-context.tsx](context/menu-context.tsx)
2. **UI Components**: Add new components in `/components`
3. **Pages**: Create new routes in `/app`
4. **Styling**: Update Tailwind config or [styles/globals.css](styles/globals.css)

### Type Definitions

All TypeScript interfaces are defined in [types/index.ts](types/index.ts):
- `MenuItem`: Menu item structure
- `CartItem`: Cart item with quantity
- `Order`: Order with items and total

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, you can specify a different port:
```bash
pnpm dev -p 3001
```

### Build Errors

TypeScript build errors are currently ignored in production builds. To enable strict checking, update [next.config.mjs](next.config.mjs):
```javascript
typescript: {
  ignoreBuildErrors: false  // Change to false
}
```

### Dependency Issues

If you encounter dependency issues, try:
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

## License

This project is private and proprietary.

## Support

For issues or questions, please open an issue in the repository.
