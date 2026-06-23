# START HERE

Welcome to GeekRemix-Starterkit! This guide will get you up and running in 5 minutes.

## 1. Install & Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# In another terminal, run on web
npm run web
```

Your app is now running at `http://localhost:19006` (or similar).

## 2. What You'll See

You'll land on the **Launchpad** (`/`), which shows:
- System status (all green)
- Starter modes (12 available)
- App presets (15 available)
- Quick links to Builder, Templates, Dashboard

## 3. Explore the Routes

Click around:
- **Builder** (`/builder`) - Create/edit your app manifest
- **Templates** (`/templates`) - Browse 15 starter templates
- **Dashboard** (`/dashboard`) - Workstation overview
- **Settings** (`/settings`) - Customize theme and preferences
- **Preview** (`/preview`) - Live app preview (coming soon)
- **Blueprint** (`/blueprint`) - View your manifest as JSON
- **Export** (`/export`) - Export generator (future layer)

## 4. Customize

### Change the Theme

All styles are theme-driven. Edit `src/theme/themes.ts` to modify colors, or import a different theme:

```typescript
import { THEME_PRESETS } from '@/theme/themes';
const theme = THEME_PRESETS['creator-pink']; // 15 themes available
```

### Add a New Route

Create a new file in `src/app/mynewroute.tsx`:

```typescript
import { Screen } from '@/components/core/Screen';
import { Card } from '@/components/core/Card';

export default function MyNewRoute() {
  return (
    <Screen>
      <Card variant="elevated" padding="lg">
        {/* Your content */}
      </Card>
    </Screen>
  );
}
```

Expo Router will automatically add it to navigation.

### Add a Custom Component

Create `src/components/core/MyComponent.tsx`:

```typescript
import React from 'react';
import { View, Text } from 'react-native';
import { colors, spacing } from '@/theme/tokens';

export function MyComponent() {
  return (
    <View style={{ padding: spacing.lg }}>
      <Text style={{ color: colors.primary }}>Hello</Text>
    </View>
  );
}
```

## 5. Common Tasks

### Run Type Checking

```bash
npm run type-check
```

### Run Linter

```bash
npm run lint
```

### Build for Production

```bash
# Web
npm run build:web

# iOS
npm run build:ios

# Android
npm run build:android
```

### Reset to Template

```bash
npm run reset
```

## 6. Read the Full Docs

- **ARCHITECTURE.md** - Folder structure and design decisions
- **MANIFEST_SYSTEM.md** - How the manifest-driven system works
- **THEME_SYSTEM.md** - How themes are structured and customized
- **PRESETS.md** - App presets and starter modes
- **COMPONENTS.md** - Component reference
- **MODULES.md** - Optional modules (auth, payments, AI, etc.)
- **ROADMAP.md** - What's coming next

## 7. Key Concepts

### Manifest-Driven
Your entire app structure is defined in a **manifest** (JSON object). Every screen, block, and feature is configurable without touching code.

### Theme System
All colors, typography, spacing, and effects are **theme-driven**. Switch themes by changing one variable.

### No Lock-In
No required backend. Auth, payments, AI, and analytics are **optional modules** you add only if needed.

### Reusable
Use this repo for multiple projects. Clone, rename, customize, and build.

## 8. Next Steps

1. Open the **Builder** (`/builder`) and create your first app manifest
2. Visit **Settings** (`/settings`) and explore theme options
3. Check **Templates** to see what's possible
4. Read **ARCHITECTURE.md** to understand the folder structure
5. Start building!

---

**Questions?** Check the docs folder or open an issue.

**Ready?** Open `src/app/index.tsx` and start customizing the Launchpad screen!
