# E-Commerce React Application with Redux

This is a full-featured e-commerce application built with Next.js 16, React 19, Redux Toolkit, and TypeScript.

## Features

- ✅ **User Authentication**: Login functionality using DummyJSON API with JWT token storage
- ✅ **Product Listing**: Browse products from DummyJSON API with category filters and pagination
- ✅ **Shopping Cart**: Add/remove products with Redux state management
- ✅ **Cart Badge**: Real-time cart item count in navigation
- ✅ **Checkout Page**: Comprehensive checkout with order summary and item management
- ✅ **Responsive Design**: Mobile-friendly UI built with Tailwind CSS and shadcn/ui

## Tech Stack

- **Next.js 16** - React framework with App Router
- **React 19** - Latest React features
- **Redux Toolkit** - State management
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **shadcn/ui** - UI components
- **DummyJSON API** - Product and auth data

## Getting Started

### Installation

1. Clone the repository:
```bash
git clone <your-repository-url>
cd <project-name>
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Test Credentials

Use these credentials to login (from DummyJSON):
- **Username**: emilys
- **Password**: emilyspass

## Project Structure

```
├── app/
│   ├── login/          # Login page
│   ├── checkout/       # Checkout page
│   ├── page.tsx        # Home page with products
│   └── layout.tsx      # Root layout with Redux provider
├── components/
│   ├── navbar.tsx      # Navigation with cart badge
│   └── ui/            # shadcn/ui components
├── lib/
│   ├── features/       # Redux slices (auth, cart)
│   ├── store.ts        # Redux store configuration
│   ├── store-provider.tsx  # Redux provider component
│   ├── hooks.ts        # Typed Redux hooks
│   └── types.ts        # TypeScript interfaces
└── README.md
```

## Redux Implementation

### State Management

- **Auth Slice**: Manages user authentication and JWT token
- **Cart Slice**: Manages shopping cart items, quantities, and totals

### Features

- Token persistence in localStorage
- Auto-rehydration on app load
- Type-safe hooks for Redux operations

## API Endpoints Used

- **Authentication**: `https://dummyjson.com/auth/login`
- **Products**: `https://dummyjson.com/products`
- **Categories**: `https://dummyjson.com/products/categories`
- **Category Products**: `https://dummyjson.com/products/category/{category}`

## Git Repository Setup (Step 7)

To set up your Git repository:

1. Initialize Git (if not already done):
```bash
git init
```

2. Add all files:
```bash
git add .
```

3. Create initial commit:
```bash
git commit -m "Initial commit: E-commerce app with Redux"
```

4. Create a new repository on GitHub/GitLab/Bitbucket

5. Add remote and push:
```bash
git remote add origin <your-repository-url>
git branch -M main
git push -u origin main
```

## Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run start\` - Start production server
- \`npm run lint\` - Run ESLint

## Features Implemented

### Step 1: React App Setup ✅
- Modern Next.js 16 application with App Router
- TypeScript configuration
- Organized project structure

### Step 2: Redux Integration ✅
- Redux Toolkit setup with proper TypeScript types
- Separate slices for auth and cart
- Typed hooks for type-safe Redux usage

### Step 3: User Authentication ✅
- Login page with DummyJSON API
- JWT token storage in localStorage
- Protected routes
- Error handling with user feedback

### Step 4: Home Page with Products ✅
- Product fetching from API
- Category-wise filters
- Pagination functionality
- Responsive grid layout

### Step 5: Add to Cart ✅
- Redux-based cart management
- Cart badge in navigation showing item count
- Toast notifications for user feedback

### Step 6: Checkout Page ✅
- Comprehensive cart item list
- Quantity management (increase/decrease)
- Remove items functionality
- Order summary with totals
- Tax calculation
- Elegant and intuitive UI

## License

MIT
```

This project was created with [v0](https://v0.dev) by Vercel.
