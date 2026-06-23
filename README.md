# GeekRemix-Starterkit

A clean, reusable **Expo + TypeScript** starter kit for building mobile apps, web apps, dashboards, builders, and more.

## What This Is

GeekRemix-Starterkit is **not** a one-off app. It's a **reusable foundation** you can pull anytime you're building:

- Mobile apps
- Web apps
- App builders
- Dashboards
- Client portals
- Creator tools
- Booking apps
- Catalogs
- Internal tools
- AI workflow frontends
- And more

## What's Included

### Foundation
- **Expo** + **Expo Router** for cross-platform routing
- **TypeScript** with strict mode enabled
- **React Native** with web compatibility
- **NativeWind** for responsive styling (ready for customization)

### Theme System
- **15 premium themes** (dark, light, neon, minimal, etc.)
- Full color palette, typography, spacing, effects
- Easy theme switching and customization

### Starter Modes
12 pre-configured starter modes:
- Mobile App
- Builder Mode
- Workstation Mode
- Client Portal
- Creator Tool
- SaaS Dashboard
- Catalog Mode
- Lead Capture
- Portfolio
- AI Workflow
- Local Business
- Internal Tool

### App Presets
15 starter templates:
- Creator Booking
- Product Catalog
- Fitness Tracker
- Lead Capture
- Portfolio
- Course App
- Client Portal
- SaaS Dashboard
- AI Workflow Tool
- Local Service Business
- Event Landing Page
- Restaurant/Menu Site
- Real Estate Listing
- Personal Brand Hub
- Agency Client Portal

### Component System
Reusable, well-named components:
- **Core**: Button, Card, Input, Section, Screen
- **Layout**: AppShell, Sidebar, Topbar, PageHeader, Grid, Stack
- **Builder**: CommandCard, PhonePreview, BlueprintPanel, TemplateCard, BlockCard

### Manifest-Driven Architecture
Define your entire app structure as JSON:
```typescript
{
  "appName": "My App",
  "appType": "mobile",
  "starterMode": "mobile-app",
  "theme": "geekremi-dark",
  "screens": [],
  "features": {
    "forms": true,
    "gallery": false,
    "payments": false,
    "auth": false,
    "database": false,
    "ai": false,
    "analytics": false,
    "notifications": false,
    "fileUpload": false,
    "messaging": false,
    "exportGenerator": false
  }
}
```

### Routes Included
- `/` - Launchpad (home, quick links, status)
- `/builder` - App manifest builder
- `/preview` - Live app preview
- `/blueprint` - Manifest viewer (JSON)
- `/templates` - Browse app presets
- `/export` - Export generator (future module)
- `/dashboard` - Workstation overview
- `/settings` - Local settings

### What's NOT Included
- No required backend services
- No required Firebase, Supabase, or other BaaS
- No forced authentication
- No payment processing
- No AI provider lock-in
- No analytics requirement
- No database requirement

**All of these are optional future modules.**

## Getting Started

### Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/GeekRemix-Starterkit.git
cd GeekRemix-Starterkit

# Install dependencies
npm install

# Start development server
npm start
```

### Quick Development

```bash
# Run on web
npm run web

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Type check
npm run type-check

# Lint
npm run lint
```

## Project Structure

```
GeekRemix-Starterkit/
├── src/
│   ├── app/              # Expo Router routes
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── builder.tsx
│   │   ├── preview.tsx
│   │   ├── blueprint.tsx
│   │   ├── templates.tsx
│   │   ├── export.tsx
│   │   ├── dashboard.tsx
│   │   └── settings.tsx
│   │
│   ├── components/       # Reusable components
│   │   ├── core/        # Button, Card, Input, etc.
│   │   ├── layout/      # AppShell, Sidebar, etc.
│   │   └── builder/     # CommandCard, etc.
│   │
│   ├── lib/             # Utilities and config
│   │   ├── builder/     # Manifest types, presets, validators
│   │   └── utils/       # cn, format, platform, ids
│   │
│   ├── theme/           # Theme system
│   │   ├── tokens.ts    # Colors, spacing, typography
│   │   └── themes.ts    # 15 theme definitions
│   │
│   └── presets/         # App preset definitions (Phase 2)
│
├── docs/                # Documentation
│   ├── START_HERE.md
│   ├── ARCHITECTURE.md
│   ├── MODES.md
│   ├── MANIFEST_SYSTEM.md
│   ├── THEME_SYSTEM.md
│   ├── PRESETS.md
│   ├── CUSTOMIZATION.md
│   ├── COMPONENTS.md
│   ├── MODULES.md
│   ├── EXPORT_LAYER.md
│   ├── ROADMAP.md
│   ├── GITHUB_SETUP.md
│   └── GITHUB_POLICIES.md
│
├── .github/
│   ├── workflows/
│   │   └── ci.yml
│   └── ISSUE_TEMPLATE/
│       ├── bug_report.md
│       ├── feature_request.md
│       └── pull_request_template.md
│
├── app.json
├── tsconfig.json
├── babel.config.js
├── metro.config.js
├── tailwind.config.js
├── package.json
├── .gitignore
├── .env.example
├── LICENSE
├── SECURITY.md
├── CONTRIBUTING.md
└── README.md
```

## Customization

### Change the Theme

```typescript
// In any component
import { THEME_PRESETS } from '@/theme/themes';

const theme = THEME_PRESETS['founder-blue'];
```

### Create a New Theme

```typescript
// In src/theme/themes.ts
export const myTheme: Theme = {
  id: 'my-theme',
  name: 'My Theme',
  dark: true,
  colors: { /* ... */ },
  radius: { /* ... */ },
  shadow: { /* ... */ },
  cardStyle: 'elevated'
};
```

### Add a New Route

```typescript
// Create src/app/mynewroute.tsx
import { Screen } from '@/components/core/Screen';
import { Card } from '@/components/core/Card';

export default function MyNewRoute() {
  return (
    <Screen>
      <Card>
        {/* Your content */}
      </Card>
    </Screen>
  );
}
```

### Add a Custom Component

```typescript
// Create src/components/core/MyComponent.tsx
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

## Reusing for a New Project

GeekRemix-Starterkit is designed to be **reusable**:

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/GeekRemix-Starterkit.git MyNewApp
cd MyNewApp

# 2. Clear git history (optional)
rm -rf .git
git init

# 3. Update app name in:
#    - app.json (expo.name, expo.slug)
#    - package.json (name)
#    - src/app/_layout.tsx (title)

# 4. Start building!
npm install
npm start
```

## Optional Future Modules

GeekRemix-Starterkit is designed to be **modular**. These are intentionally **not included** by default:

- **Auth Module** - Authentication (Firebase, Supabase, Auth0, etc.)
- **Supabase Module** - PostgreSQL database
- **Firebase Module** - Backend-as-a-Service
- **Stripe Module** - Payment processing
- **AI Module** - LLM integration
- **Export Generator Module** - Code generation
- **File Upload Module** - Cloud storage
- **Admin Module** - Admin dashboard
- **Analytics Module** - Event tracking
- **Notification Module** - Push notifications
- **Email Module** - Email sending
- **Search Module** - Full-text search

See `docs/MODULES.md` for how to add these later.

## What's Intentionally Omitted

- No fake working buttons that don't save anything
- No hardcoded data
- No unused dependencies
- No overly abstract architecture
- No lock-in to specific platforms or services
- No required backend setup

## Design Philosophy

- **Clean foundation**: Start pure, add complexity only when needed
- **Type-safe**: TypeScript strict mode throughout
- **Reusable**: Use this for many projects
- **Honest**: Mark features as "future modules" if not connected
- **Flexible**: No forced architecture
- **Premium feel**: Dark, minimal, professional design out of the box

## GitHub & Deployment

### Local Setup
See `docs/GITHUB_SETUP.md` for complete setup instructions.

### Protection Policies
See `docs/GITHUB_POLICIES.md` for recommended branch protection, CI/CD, and deployment setup.

### License
MIT - Free to use, modify, and share. See LICENSE for details.

## Contributing

See CONTRIBUTING.md for guidelines on how to contribute.

## Support

- Open an issue for bugs
- Start a discussion for questions
- Check existing issues/discussions first
- Review the docs in the `/docs` folder

## Roadmap

**Phase 1** ✅ (Complete)
- Foundation, routing, theme system, core components
- Manifest types and validation
- 7 main routes

**Phase 2** (Ready to build)
- Preset system, starter modes
- Block registry (30+ blocks)
- Feature flags and validators

**Phase 3** (Ready to build)
- Full UI routes and builder flows
- Preview system
- Blueprint viewer
- Template browser

**Phase 4** (Ready to build)
- Comprehensive documentation
- Example projects
- Export layer (future)
- Optional module guides

See `docs/ROADMAP.md` for details.

## License

MIT License - See LICENSE for details.

---

**Built with ❤️ by GeekRemix**

Start clean. Build anything.
