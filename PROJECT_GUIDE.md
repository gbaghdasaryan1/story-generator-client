# Story AI - Scalable Next.js Frontend

A production-ready, scalable frontend application built with Next.js, TypeScript, and Feature-Sliced Design architecture.

## 🏗️ Architecture

This project follows **Feature-Sliced Design (FSD)** - a modern architecture methodology for frontend applications.

### Directory Structure

```
src/
├── app/                    # Application-level configuration
│   ├── providers/          # Global providers (Theme, Query)
│   └── styles/             # Global styles and theme system
│       ├── themes/         # Theme definitions (dark, light)
│       ├── _variables.scss # Design tokens and SCSS variables
│       └── globals.scss    # Global styles
│
├── pages/                  # Next.js pages (routing only)
│   ├── _app.tsx           # App wrapper with providers
│   ├── _document.tsx      # HTML document structure
│   └── index.tsx          # Homepage
│
├── widgets/               # Composed UI blocks
│   ├── header/           # Header navigation
│   └── layout/           # Main layout wrapper
│
├── features/             # Business logic features
│   └── create-story/     # Story creation feature
│       ├── ui/           # Feature UI components
│       └── model/        # Feature logic and state
│
├── entities/             # Domain models and stores
│   └── story/
│       ├── model/        # Types and Zustand store
│       └── api/          # API functions
│
└── shared/               # Reusable utilities
    ├── api/              # Axios client and configuration
    ├── config/           # App configuration (query client, theme store)
    ├── types/            # Shared TypeScript types
    ├── hooks/            # Reusable hooks
    ├── lib/              # Utility functions
    └── ui/               # Reusable UI components
```

## 🎨 Theme System

### Dark AI Premium Theme (Default)

A modern AI SaaS look with:
- Deep dark backgrounds (#0B0F19, #111827)
- Electric violet primary accent (#7C3AED)
- Blue secondary accent (#3B82F6)
- High contrast typography
- Subtle surfaces and borders

### CSS Variables

All components use semantic CSS variables:

```scss
var(--bg-primary)          // Primary background
var(--bg-surface)          // Surface/card background
var(--accent-primary)      // Primary accent color
var(--accent-secondary)    // Secondary accent color
var(--text-primary)        // Primary text
var(--text-secondary)      // Secondary text
var(--border-color)        // Border color
// ... and more
```

### Theme Configuration

Themes are defined in:
- `src/app/styles/themes/_dark.scss` - Dark theme
- `src/app/styles/themes/_light.scss` - Light theme (placeholder)

Design tokens are stored in:
- `src/app/styles/_variables.scss` - SCSS variables and design system

## 🔧 Tech Stack

- **Next.js** (Pages Router) - React framework
- **TypeScript** - Type safety
- **SCSS Modules** - Component-scoped styling
- **Zustand** with Immer - State management
- **TanStack Query** (React Query) - Server state management
- **Axios** - HTTP client

## 📦 State Management

### UI State (Theme)
- Zustand store: `src/shared/config/theme.store.ts`
- Persisted in localStorage
- Provides: `theme`, `setTheme`, `toggleTheme`

### Domain State (Story)
- Zustand store: `src/entities/story/model/story.store.ts`
- Uses Immer middleware for immutable updates
- Redux DevTools integration in development

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn/pnpm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## 🎯 Key Features

### ✅ Implemented

- [x] Feature-Sliced Design architecture
- [x] Dark AI Premium theme with CSS variables
- [x] Theme switcher with persistence
- [x] Zustand stores with Immer middleware
- [x] TanStack Query configuration
- [x] Axios with interceptors
- [x] Story entity with types and store
- [x] Create Story feature with form
- [x] MainLayout with Header and Footer
- [x] Responsive design
- [x] TypeScript strict mode
- [x] SCSS modules for all components

### 📋 Ready for Extension

- [ ] Authentication system
- [ ] API integration with backend
- [ ] Light theme implementation
- [ ] Additional story features (edit, delete, list)
- [ ] Error boundaries
- [ ] Loading states
- [ ] Unit tests
- [ ] E2E tests

## 📚 Styling Guidelines

### Always Use CSS Variables

❌ **Bad:**
```scss
.button {
  background-color: #7C3AED;
  color: #F9FAFB;
}
```

✅ **Good:**
```scss
.button {
  background-color: var(--accent-primary);
  color: var(--text-primary);
}
```

### SCSS Modules for Components

Each component should have its own SCSS module:

```tsx
// Component.tsx
import styles from './Component.module.scss';

export const Component = () => (
  <div className={styles.container}>
    <h1 className={styles.title}>Hello</h1>
  </div>
);
```

```scss
// Component.module.scss
@import '@/app/styles/variables';

.container {
  padding: $spacing-lg;
  background-color: var(--bg-surface);
}

.title {
  color: var(--text-primary);
  font-size: $font-size-2xl;
}
```

## 🏗️ FSD Layers Explained

### 1. **app/** - Application Layer
- Global providers
- Global styles
- App-wide configuration

### 2. **pages/** - Routing Layer
- Only routing logic
- No business logic
- Compose widgets and features

### 3. **widgets/** - Widget Layer
- Composed UI blocks
- Header, Footer, Sidebar
- Can use features and entities

### 4. **features/** - Feature Layer
- Business logic
- User interactions
- Can use entities and shared

### 5. **entities/** - Entity Layer
- Domain models
- Business entities (User, Story, etc.)
- Zustand stores for domain state

### 6. **shared/** - Shared Layer
- Reusable code
- UI kit, utilities, types
- No business logic

## 🔐 Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## 📖 Development Guidelines

### Adding a New Feature

1. Create feature directory: `src/features/my-feature/`
2. Add UI components: `src/features/my-feature/ui/`
3. Add business logic: `src/features/my-feature/model/`
4. Export from index: `src/features/my-feature/index.ts`
5. Use in pages

### Adding a New Entity

1. Create entity directory: `src/entities/my-entity/`
2. Define types: `src/entities/my-entity/model/types.ts`
3. Create store: `src/entities/my-entity/model/store.ts`
4. Add API: `src/entities/my-entity/api/api.ts`
5. Export from index

### Adding a New Widget

1. Create widget directory: `src/widgets/my-widget/`
2. Add UI: `src/widgets/my-widget/ui/MyWidget.tsx`
3. Add styles: `src/widgets/my-widget/ui/MyWidget.module.scss`
4. Export from index

## 🤝 Contributing

1. Follow FSD architecture principles
2. Use TypeScript strictly
3. Use SCSS modules for styling
4. Always use CSS variables for theming
5. Keep components small and focused
6. Write semantic HTML

## 📝 License

MIT

---

**Built with ❤️ using Next.js and Feature-Sliced Design**
