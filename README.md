# Next.js 15 PWA with Serwist

A modern Progressive Web Application built with Next.js 15, TypeScript, Tailwind CSS, and Serwist service worker. This app demonstrates PWA capabilities including offline functionality, caching strategies, and installable web app features using the JSONPlaceholder API for blog posts.

## 🚀 Features

- **Progressive Web App (PWA)** - Installable, offline-capable web application
- **Next.js 15** - Latest Next.js with App Router
- **TypeScript** - Full type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Serwist** - Modern service worker library for caching and offline functionality
- **Offline Support** - Works without internet connection with cached content
- **JSONPlaceholder API** - Fetches blog posts and post details
- **Responsive Design** - Mobile-first responsive layout
- **Service Worker Caching** - Intelligent caching strategies for different content types

## 📱 PWA Capabilities

- **Installable** - Can be installed on desktop and mobile devices
- **Offline First** - Content available even without internet connection
- **Background Sync** - Updates content when connection is restored
- **Push Notifications Ready** - Infrastructure ready for push notifications
- **App-like Experience** - Native app-like user interface and navigation

## 🛠 Tech Stack

- [Next.js 15](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Serwist](https://serwist.pages.dev/) - Service worker and PWA functionality
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) - Mock API for demo data

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd nextjs-pwa-app
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 API Integration

The app uses [JSONPlaceholder API](https://jsonplaceholder.typicode.com/) to demonstrate:

- **Posts List** (`/posts`) - Displays all blog posts
- **Post Details** (`/posts/[id]`) - Shows individual post content
- **Caching Strategy** - API responses are cached for offline access

## 🔧 PWA Configuration

### Service Worker (`src/app/sw.ts`)

### Caching Strategies

- **Precaching** - Static assets and key pages
- **Runtime Caching** - API responses and dynamic content
- **Offline Fallback** - Custom offline page for uncached routes

## 📱 Installation as PWA

### Desktop (Chrome/Edge)
1. Visit the app in your browser
2. Click the install button in the address bar
3. Follow the installation prompt

### Mobile (Android/iOS)
1. Open the app in your mobile browser
2. Tap "Add to Home Screen" in the browser menu
3. Confirm installation

## 🧪 Testing PWA Features

### Testing Offline Functionality

1. Build the production version:
```bash
npm run build
npm start
```

2. Open Chrome DevTools
3. Go to Application → Service Workers
4. Verify service worker is running
5. Go to Network tab and check "Offline"
6. Navigate through the app to test offline functionality

### Testing Installation

1. Open Chrome DevTools
2. Go to Application → Manifest
3. Verify manifest is loaded correctly
4. Test "Add to homescreen" functionality


### Key Scripts

```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```
