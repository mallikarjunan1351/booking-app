# ✈️ StayScape - Modern Booking Application

A premium, responsive hotel and property booking application built with React, TypeScript, and Framer Motion. StayScape offers a beautiful, mobile-first user experience with smooth animations and a modern design system.

![StayScape Banner](https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=400&fit=crop)

## ✨ Features

### 🎨 User Interface
- **Modern Design System** - Carefully crafted CSS variables for consistent theming
- **Dark Mode Support** - Seamless light/dark theme switching with system preference detection
- **Smooth Animations** - Framer Motion powered transitions, hovers, and page animations
- **Responsive Layout** - Mobile-first design that works on phones, tablets, and desktops
- **Glass Morphism Effects** - Modern UI with backdrop blur and transparency

### 📱 Core Functionality
- **Property Browsing** - Explore 12+ luxury properties across 6 categories
- **Category Filtering** - Filter by Mountain, Beach, Design, Island, City, Countryside
- **Smart Search** - Location-based search with autocomplete suggestions
- **Favorites System** - Save and manage favorite properties (persisted in localStorage)
- **Date Selection** - Interactive calendar for check-in/check-out dates
- **Advanced Filters** - Price range slider, rating filter, room/bed counters

### 📄 Pages
| Page | Description |
|------|-------------|
| **Onboarding** | Beautiful intro with 3D image animation |
| **Home** | Search bar, category chips, property grid |
| **Property Details** | Hero images, amenities, pricing, booking |
| **Search** | Location autocomplete, recent searches, date picker |
| **Filters** | Destination type, price slider, ratings, rooms |
| **Favorites** | Saved properties with empty state |
| **Profile** | User info, settings menu, dark mode toggle |

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI library with concurrent features |
| **TypeScript** | Type-safe development |
| **Vite** | Fast build tool and dev server |
| **React Router v6** | Client-side routing |
| **Framer Motion** | Production-ready animations |
| **Lucide React** | Beautiful icon library |
| **CSS Modules** | Scoped component styles |

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/           # Layout components
│   │   ├── Layout.tsx    # Main wrapper with page transitions
│   │   ├── Header.tsx    # Desktop navigation header
│   │   └── BottomNav.tsx # Mobile bottom navigation
│   └── ui/               # Reusable UI components
│       ├── Button.tsx    # Button with variants
│       ├── PropertyCard.tsx
│       ├── CategoryChip.tsx
│       ├── Input.tsx
│       ├── Counter.tsx
│       └── Calendar.tsx
├── context/
│   └── AppContext.tsx    # Global state management
├── data/
│   ├── properties.ts     # Mock property data
│   └── categories.ts     # Category definitions
├── pages/                # Route components
│   ├── Onboarding.tsx
│   ├── Home.tsx
│   ├── PropertyDetails.tsx
│   ├── Search.tsx
│   ├── Filters.tsx
│   ├── Favorites.tsx
│   └── Profile.tsx
├── styles/
│   ├── variables.css     # Design tokens
│   └── global.css        # Global styles
├── types/
│   └── index.ts          # TypeScript interfaces
├── App.tsx               # Root component with routing
└── main.tsx              # Entry point
```

## 📱 Responsive Design

StayScape is built mobile-first with breakpoints for all screen sizes:

| Breakpoint | Target | Layout |
|------------|--------|--------|
| `< 480px` | Mobile | Single column, bottom nav |
| `480-768px` | Tablet | 2-column grid |
| `768-1024px` | Small Desktop | 3-column grid, header nav |
| `> 1024px` | Desktop | 4-column grid, full features |

### Key Responsive Features:
- **Bottom Navigation** (mobile) ↔ **Header Navigation** (desktop)
- **Stacked Layout** (mobile) ↔ **Side-by-side** (desktop)
- **Touch-optimized** tap targets on mobile
- **Hover states** on desktop
- **Safe area insets** for notched devices

## 🚀 Scalability

### Current Architecture Supports:

1. **Component-Based Design**
   - Reusable UI components with variants
   - Easy to extend with new components
   - CSS Modules prevent style conflicts

2. **Modular Data Layer**
   - Mock data can be easily replaced with API calls
   - Type-safe interfaces ready for backend integration
   - Prepared for pagination and infinite scroll

3. **State Management Ready**
   - React Context for global state
   - Easy migration to Redux/Zustand if needed
   - LocalStorage persistence for offline support

### Scaling Recommendations:

```mermaid
graph TB
    subgraph "Current State"
        A[React Context] --> B[Mock Data]
        B --> C[LocalStorage]
    end
    
    subgraph "Scale Path"
        D[Redux/Zustand] --> E[REST/GraphQL API]
        E --> F[Database]
        F --> G[CDN for Images]
    end
    
    A -.-> D
    B -.-> E
    C -.-> F
```

#### Backend Integration Points:
- **Authentication** - Add JWT/OAuth in `AppContext`
- **Property API** - Replace `properties.ts` with API service
- **Booking API** - Implement booking flow in `PropertyDetails`
- **User API** - Replace mock user with auth service
- **Image CDN** - Replace Unsplash URLs with optimized assets

#### Performance Optimizations:
- [ ] Implement React Query for data fetching
- [ ] Add image lazy loading with Intersection Observer
- [ ] Code split routes with `React.lazy`
- [ ] Add Service Worker for offline support
- [ ] Implement virtual scrolling for large lists

## 🏃 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd booking-app

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🎨 Design System

### Colors
```css
--color-primary: #10B981    /* Emerald green */
--color-primary-dark: #059669
--color-primary-50: #ECFDF5
```

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Spacing Scale
4px base unit: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80`

### Border Radius
`6px, 8px, 12px, 16px, 24px, full`

## 🔮 Future Roadmap

- [ ] Real booking flow with payment integration
- [ ] User authentication (OAuth, Social login)
- [ ] Property reviews and ratings
- [ ] Multi-language support (i18n)
- [ ] Push notifications
- [ ] Map view with property markers
- [ ] Price comparison
- [ ] Host dashboard
- [ ] Admin panel

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

---

**Built with ❤️ using React, TypeScript, and Framer Motion**
