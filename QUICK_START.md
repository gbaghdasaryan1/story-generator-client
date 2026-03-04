# 🚀 Quick Start Guide

## Story Generation Platform - Frontend Setup

This guide will help you get the frontend running in under 5 minutes.

---

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Backend API running at `http://localhost:3000` (or update the URL)

---

## Installation

### 1. Install Dependencies

```bash
npm install --legacy-peer-deps
```

> **Note**: We use `--legacy-peer-deps` due to React 19 compatibility.

### 2. Configure Environment

Create `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### 3. Start Development Server

```bash
npm run dev
```

The app will be available at [http://localhost:3001](http://localhost:3001)

---

## 📚 Available Pages

### Public Pages

- **Home**: [http://localhost:3001/](http://localhost:3001/)
- **Login**: [http://localhost:3001/login](http://localhost:3001/login)
- **Register**: [http://localhost:3001/register](http://localhost:3001/register)
- **Explore**: [http://localhost:3001/explore](http://localhost:3001/explore)
- **About**: [http://localhost:3001/about](http://localhost:3001/about)

### Protected Pages (Login Required)

- **Dashboard**: [http://localhost:3001/dashboard](http://localhost:3001/dashboard)
- **Profile**: [http://localhost:3001/profile](http://localhost:3001/profile)
- **Generate Story**: [http://localhost:3001/generate](http://localhost:3001/generate)
- **Stories Library**: [http://localhost:3001/stories](http://localhost:3001/stories)

---

## 🎯 Key Features Implemented

### ✅ Authentication
- Login with JWT
- Register new account
- Protected routes
- Automatic token refresh

### ✅ Story Management
- Create stories manually
- Edit story title & description
- Add/Edit/Delete chapters
- Publish/Unpublish stories
- Delete stories

### ✅ AI Story Generation
- Generate stories with AI
- Real-time polling for generation status
- Customizable: genre, themes, length
- Auto-redirect when complete

### ✅ Public Explore
- Browse public stories
- Search stories
- Filter by genre
- Sort by trending/latest/top-rated
- Pagination

### ✅ Social Features
- Like stories (with optimistic UI)
- Bookmark stories
- View counts
- Author profiles

### ✅ UI Components
- Responsive design
- Loading states
- Skeleton loaders
- Modal dialogs
- Confirmation dialogs
- Toast notifications (ready)

---

## 🛠 Development Tools

### Run Linter

```bash
npm run lint
```

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

---

## 📂 Project Structure

```
src/
├── app/               # App configuration & providers
├── pages/             # Next.js pages (routing)
├── widgets/           # Page-level components
├── features/          # Feature modules (auth, likes, etc.)
├── entities/          # Domain entities (story, user)
├── shared/            # Shared code (UI, API, hooks)
└── styles/            # Global styles
```

---

## 🔧 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3001
npx kill-port 3001

# Or use a different port
PORT=3002 npm run dev
```

### API Connection Issues

1. Check that backend is running at `http://localhost:3000`
2. Verify `NEXT_PUBLIC_API_URL` in `.env.local`
3. Check browser console for CORS errors

### Authentication Not Working

1. Clear localStorage: `localStorage.clear()`
2. Clear browser cookies
3. Restart development server
4. Check token in localStorage: `localStorage.getItem('auth-token')`

### TypeScript Errors

```bash
# Check for type errors
npx tsc --noEmit
```

---

## 🎨 Customization

### Change Theme Colors

Edit `/src/app/styles/_variables.scss`:

```scss
$primary-color: #667eea;
$secondary-color: #764ba2;
```

### Change API URL

Update `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://your-api.com/api
```

### Add New Page

1. Create file in `/src/pages/my-page.tsx`
2. Import layout & components
3. Use `<ProtectedRoute>` if authentication required

```tsx
import { ProtectedRoute } from '@/shared/lib/ProtectedRoute';
import { AppLayout } from '@/widgets/app-layout';

export default function MyPage() {
  return (
    <ProtectedRoute>
      <AppLayout pageTitle="My Page">
        <div>Content here</div>
      </AppLayout>
    </ProtectedRoute>
  );
}
```

---

## 📖 Documentation

- **Architecture Guide**: See [FRONTEND_ARCHITECTURE.md](./FRONTEND_ARCHITECTURE.md)
- **API Reference**: See backend API documentation
- **Component Library**: Check `/src/shared/ui/` folder

---

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

## 📝 Common Tasks

### Create a New Feature

```bash
mkdir -p src/features/my-feature/{api,lib,ui,model}
touch src/features/my-feature/index.ts
```

### Create a New Entity

```bash
mkdir -p src/entities/my-entity/{api,lib,model}
touch src/entities/my-entity/index.ts
```

### Create a New UI Component

```bash
mkdir -p src/shared/ui/MyComponent
touch src/shared/ui/MyComponent/MyComponent.tsx
touch src/shared/ui/MyComponent/MyComponent.module.scss
touch src/shared/ui/MyComponent/index.ts
```

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Netlify

```bash
# Build command
npm run build

# Publish directory
.next
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 🎉 You're All Set!

Your Story Generation Platform frontend is ready to go!

- Start creating stories
- Generate stories with AI
- Explore public stories
- Build amazing features

**Happy Coding! 🎨✨**

---

For detailed architecture information, see [FRONTEND_ARCHITECTURE.md](./FRONTEND_ARCHITECTURE.md)
