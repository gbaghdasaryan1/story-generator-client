# 🎨 Frontend Architecture Guide

## Story Generation Platform - Production-Ready Frontend

This document provides a comprehensive guide to the frontend architecture of the Story Generation Platform.

---

## 📚 Table of Contents

1. [Tech Stack](#tech-stack)
2. [Architecture Overview](#architecture-overview)
3. [Folder Structure](#folder-structure)
4. [Core Features](#core-features)
5. [API Integration](#api-integration)
6. [State Management](#state-management)
7. [Authentication Flow](#authentication-flow)
8. [Pages & Routes](#pages--routes)
9. [UI Components](#ui-components)
10. [Development Guide](#development-guide)
11. [Best Practices](#best-practices)

---

## 🛠 Tech Stack

- **Framework**: Next.js 16+ (Pages Router)
- **Language**: TypeScript 5+
- **Styling**: SCSS Modules
- **State Management**: 
  - Zustand (Client state, Auth)
  - React Query (Server state)
- **HTTP Client**: Axios
- **Animations**: Framer Motion
- **Form Validation**: Manual validation (Zod ready)

---

## 🏗 Architecture Overview

The project follows **Feature-Sliced Design (FSD)** architecture with these layers:

```
src/
├── app/          # Application setup (providers, config)
├── pages/        # Next.js pages (routing)
├── widgets/      # Page-level compositions
├── features/     # Business logic features
├── entities/     # Domain models
├── shared/       # Reusable utilities & UI
└── styles/       # Global styles
```

### Architecture Principles

1. **Separation of Concerns**: Each layer has a specific purpose
2. **Unidirectional Dependencies**: Lower layers don't import from higher layers
3. **Feature Isolation**: Features are self-contained modules
4. **Type Safety**: Strict TypeScript throughout
5. **Scalability**: Easy to add new features without refactoring

---

## 📁 Folder Structure

### `/src/shared`
Reusable code across the entire application.

```
shared/
├── api/
│   └── client.ts           # Axios instance with interceptors
├── types/
│   ├── api.types.ts        # Core TypeScript interfaces
│   └── theme.types.ts      # Theme-related types
├── ui/                     # Reusable UI components
│   ├── Button/
│   ├── Input/
│   ├── Card/
│   ├── Modal/
│   ├── Pagination/
│   ├── Loader/
│   └── StoryCard/
├── hooks/                  # Custom React hooks
├── lib/
│   ├── ProtectedRoute.tsx  # Route protection HOC
│   ├── PageTransition.tsx  # Page transitions
│   └── animations.ts       # Framer Motion configs
└── config/
    ├── query-client.ts     # React Query config
    └── theme.store.ts      # Theme state management
```

### `/src/entities`
Domain entities with their APIs and business logic.

```
entities/
├── story/
│   ├── api/
│   │   ├── stories.api.ts  # Story CRUD operations
│   │   └── chapters.api.ts # Chapter operations
│   ├── lib/
│   │   ├── useStories.ts   # Story hooks
│   │   └── useChapters.ts  # Chapter hooks
│   ├── model/              # Story types & models
│   └── index.ts
└── public-story/
    ├── api/
    ├── lib/
    ├── model/
    └── index.ts
```

### `/src/features`
Feature-specific logic (like auth, likes, bookmarks).

```
features/
├── auth/
│   ├── api/
│   │   └── auth.api.ts     # Auth API calls
│   ├── model/
│   │   ├── auth.store.ts   # Zustand auth store
│   │   ├── auth.types.ts   # Auth types
│   │   └── useAuth.ts      # Auth hook
│   ├── ui/
│   │   ├── LoginForm.tsx
│   │   └── RegisterForm.tsx
│   └── index.ts
├── like-story/
│   ├── api/
│   ├── lib/
│   └── index.ts
├── bookmark-story/
│   ├── api/
│   ├── lib/
│   └── index.ts
└── create-story/
    ├── api/
    │   └── generation.api.ts  # AI generation API
    ├── model/
    │   └── useGeneration.ts   # Generation hooks with polling
    └── index.ts
```

### `/src/widgets`
Page-level composite components.

```
widgets/
├── header/
├── app-layout/
├── auth-layout/
├── marketing-layout/
├── dashboard-overview/
├── explore/
├── stories-library/
└── public-story-view/
```

### `/src/pages`
Next.js pages (routing).

```
pages/
├── _app.tsx              # App wrapper
├── _document.tsx         # HTML document
├── index.tsx             # Home page
├── login.tsx             # Login page
├── register.tsx          # Register page
├── dashboard.tsx         # User dashboard
├── profile.tsx           # User profile
├── generate.tsx          # AI generation page ✨
├── stories/
│   ├── index.tsx         # Stories library
│   ├── [id].tsx          # Story editor ✨
│   └── create.tsx        # Create story
└── explore/
    ├── index.tsx         # Public stories
    └── [id].tsx          # Story detail view
```

---

## 🔥 Core Features

### 1. **Authentication System**

**Location**: `/src/features/auth`

- JWT token-based authentication
- Zustand store for auth state persistence
- Axios interceptor for automatic token attachment
- Protected routes with redirect
- Login, Register, Forgot Password flows

**Usage**:
```tsx
import { useAuth } from '@/features/auth';

function MyComponent() {
  const { user, login, logout, isAuthenticated } = useAuth();
  
  const handleLogin = async () => {
    await login({ email, password });
  };
  
  return <div>{user?.name}</div>;
}
```

### 2. **Story Management**

**Location**: `/src/entities/story`

- CRUD operations for stories
- Chapter management
- Optimistic updates with React Query
- Real-time synchronization

**Usage**:
```tsx
import { useStories, useUpdateStory } from '@/entities/story';

function Dashboard() {
  const { data: stories, isLoading } = useStories();
  const updateMutation = useUpdateStory(storyId);
  
  const handleUpdate = async (updates) => {
    await updateMutation.mutateAsync(updates);
  };
  
  return <div>...</div>;
}
```

### 3. **AI Story Generation** ✨

**Location**: `/src/features/create-story`

- Generate stories with AI
- Real-time polling for generation status
- Automatic redirect when complete

**Usage**:
```tsx
import { useGenerateStory, useGenerationJob } from '@/features/create-story';

function GeneratePage() {
  const generateMutation = useGenerateStory();
  const { data: job, isPolling } = useGenerationJob(jobId);
  
  const handleGenerate = async (prompt, genre, themes) => {
    await generateMutation.mutateAsync({ prompt, genre, themes });
  };
  
  return <div>{isPolling ? 'Generating...' : 'Done!'}</div>;
}
```

### 4. **Social Features**

**Location**: `/src/features/like-story`, `/src/features/bookmark-story`

- Like/Unlike stories
- Bookmark stories
- Optimistic UI updates

**Usage**:
```tsx
import { useLikeStory } from '@/features/like-story';
import { useBookmarkStory } from '@/features/bookmark-story';

function StoryActions({ storyId, isLiked, isBookmarked }) {
  const likeMutation = useLikeStory(storyId);
  const bookmarkMutation = useBookmarkStory(storyId);
  
  return (
    <div>
      <button onClick={() => likeMutation.mutate(isLiked)}>Like</button>
      <button onClick={() => bookmarkMutation.mutate(isBookmarked)}>Bookmark</button>
    </div>
  );
}
```

---

## 🔌 API Integration

### Axios Client

**File**: `/src/shared/api/client.ts`

```typescript
import { apiClient, api } from '@/shared/api/client';

// The client automatically:
// - Adds Authorization header from localStorage
// - Handles 401 errors (redirects to login)
// - Logs requests in development
// - Has 30-second timeout

// Usage:
const response = await api.get('/stories');
const story = await api.post('/stories', data);
```

### API Functions

Each entity/feature has its own API file:

```typescript
// src/entities/story/api/stories.api.ts
export const storiesApi = {
  getMyStories: async (params) => { ... },
  getStory: async (id) => { ... },
  createStory: async (data) => { ... },
  updateStory: async (id, data) => { ... },
  deleteStory: async (id) => { ... },
};
```

### React Query Integration

```typescript
import { useQuery, useMutation } from '@tanstack/react-query';
import { storiesApi } from '../api/stories.api';

export function useStories() {
  return useQuery({
    queryKey: ['stories'],
    queryFn: storiesApi.getMyStories,
  });
}

export function useUpdateStory(id) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data) => storiesApi.updateStory(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['stories']);
      queryClient.invalidateQueries(['stories', id]);
    },
  });
}
```

---

## 🗄 State Management

### Zustand (Client State)

Used for: Authentication, UI state, Theme

```typescript
// src/features/auth/model/auth.store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      
      setUser: (user, token) => set({ user, accessToken: token, isAuthenticated: true }),
      logout: () => set({ user: null, accessToken: null, isAuthenticated: false }),
    }),
    { name: 'auth-storage' }
  )
);
```

### React Query (Server State)

Used for: API data, caching, synchronization

```typescript
// Query client configuration
// src/shared/config/query-client.ts
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
```

---

## 🔐 Authentication Flow

### 1. Login

```
User → LoginForm → useAuth.login() → authApi.login() 
→ Store token in localStorage & Zustand 
→ Redirect to dashboard
```

### 2. Request with Token

```
Component → API call → Axios interceptor 
→ Attach Bearer token from localStorage 
→ Send request
```

### 3. 401 Handling

```
401 Response → Axios interceptor 
→ Clear token & auth state 
→ Redirect to /login
```

### 4. Protected Routes

```tsx
// pages/dashboard.tsx
export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <AppLayout>
        <DashboardContent />
      </AppLayout>
    </ProtectedRoute>
  );
}
```

---

## 🎯 Pages & Routes

### Public Routes

- `/` - Landing page
- `/login` - Login page
- `/register` - Register page
- `/explore` - Public stories
- `/explore/[id]` - Story detail view
- `/about` - About page
- `/how-it-works` - How it works
- `/pricing` - Pricing page

### Protected Routes (Require Auth)

- `/dashboard` - User dashboard
- `/profile` - User profile
- `/stories` - User stories library
- `/stories/[id]` - Story editor ✨
- `/stories/create` - Create new story
- `/generate` - AI story generation ✨

---

## 🎨 UI Components

### Button

```tsx
import { Button } from '@/shared/ui';

<Button variant="primary" size="lg" isLoading={loading}>
  Click Me
</Button>
```

**Variants**: `primary`, `secondary`, `outline`, `ghost`, `danger`
**Sizes**: `sm`, `md`, `lg`

### Card

```tsx
import { Card, CardHeader, CardBody, CardFooter } from '@/shared/ui';

<Card hover>
  <CardHeader>Title</CardHeader>
  <CardBody>Content</CardBody>
  <CardFooter>Footer</CardFooter>
</Card>
```

### Modal

```tsx
import { Modal, ConfirmModal } from '@/shared/ui';

<Modal isOpen={open} onClose={handleClose} title="My Modal">
  Content here
</Modal>

<ConfirmModal
  isOpen={open}
  onClose={handleClose}
  onConfirm={handleConfirm}
  title="Delete Story?"
  message="This action cannot be undone."
  variant="danger"
/>
```

### Pagination

```tsx
import { Pagination } from '@/shared/ui';

<Pagination
  currentPage={page}
  totalPages={totalPages}
  onPageChange={setPage}
/>
```

### StoryCard

```tsx
import { StoryCard } from '@/shared/ui';

<StoryCard
  story={story}
  onLike={handleLike}
  onBookmark={handleBookmark}
  isLiked={isLiked}
  isBookmarked={isBookmarked}
  href={`/explore/${story.id}`}
/>
```

### Loader

```tsx
import { Loader, StoryCardSkeleton } from '@/shared/ui';

<Loader size="lg" fullScreen text="Loading..." />
<StoryCardSkeleton />
```

---

## 👨‍💻 Development Guide

### Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### Code Style

- Use TypeScript for all files
- Use SCSS modules for styling
- Follow component structure:
  ```tsx
  import React from 'react';
  import styles from './Component.module.scss';
  
  export interface ComponentProps {
    ...
  }
  
  export const Component: React.FC<ComponentProps> = ({ ...props }) => {
    return <div className={styles.container}>...</div>;
  };
  ```

### Adding a New Feature

1. Create feature folder in `/src/features/my-feature`
2. Add API file: `api/myFeature.api.ts`
3. Add hooks: `lib/useMyFeature.ts`
4. Add UI components: `ui/MyFeatureComponent.tsx`
5. Export from `index.ts`

### Adding a New Page

1. Create page file in `/src/pages`
2. Wrap with `<ProtectedRoute>` if needed
3. Use appropriate layout wrapper
4. Add to navigation if public

---

## ✅ Best Practices

### React Query

- Use query keys from `QUERY_KEYS` constants
- Implement optimistic updates for mutations
- Invalidate queries after mutations
- Use `enabled` option for conditional queries

### TypeScript

- Define interfaces for all props
- Use strict typing for API responses
- Export types from shared/types
- Avoid `any` type

### Performance

- Lazy load route components
- Use React.memo for expensive components
- Implement pagination for lists
- Use debounce for search inputs

### Security

- Never expose sensitive data in client
- Validate user input
- Use HTTPS in production
- Implement CSRF protection

### Error Handling

- Show user-friendly error messages
- Log errors to console in development
- Implement error boundaries
- Handle loading and empty states

---

## 🚀 Production Deployment

### Pre-deployment Checklist

- [ ] All environment variables set
- [ ] API base URL points to production
- [ ] Build completes without errors
- [ ] All routes are tested
- [ ] Authentication flow works
- [ ] Error pages exist
- [ ] SEO meta tags added

### Build Command

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
vercel --prod
```

---

## 📖 API Endpoints Reference

### Authentication

- `POST /auth/login` - Login user
- `POST /auth/register` - Register user
- `POST /auth/logout` - Logout user
- `GET /auth/me` - Get current user
- `POST /auth/forgot-password` - Request password reset

### Stories

- `GET /stories` - Get user stories
- `GET /stories/:id` - Get story detail
- `POST /stories` - Create story
- `PATCH /stories/:id` - Update story
- `DELETE /stories/:id` - Delete story
- `POST /stories/generate` - Generate story with AI ✨

### Chapters

- `GET /stories/:id/chapters` - Get chapters
- `POST /stories/:id/chapters` - Create chapter
- `PATCH /stories/:id/chapters/:chapterId` - Update chapter
- `DELETE /stories/:id/chapters/:chapterId` - Delete chapter

### Public

- `GET /explore/stories` - Get public stories (with filters)
- `GET /explore/stories/:id` - Get public story detail

### Social

- `POST /stories/:id/like` - Like story
- `DELETE /stories/:id/like` - Unlike story
- `POST /stories/:id/bookmark` - Bookmark story
- `DELETE /stories/:id/bookmark` - Remove bookmark

---

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Query Documentation](https://tanstack.com/query)
- [Zustand Documentation](https://zustand-demo.pmnd.rs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Feature-Sliced Design](https://feature-sliced.design/)

---

## 📝 License

MIT

---

**Built with ❤️ by the Story AI Team**

For questions or support, contact: support@storyai.com
