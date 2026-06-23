# Architecture

## Folder Structure

```
src/
├── app/                 # Expo Router routes (file-based routing)
│   ├── _layout.tsx      # Root layout with stack configuration
│   ├── index.tsx        # Launchpad (home)
│   ├── builder.tsx      # Manifest builder
│   ├── preview.tsx      # Live preview
│   ├── blueprint.tsx    # Manifest viewer
│   ├── templates.tsx    # Template browser
│   ├── export.tsx       # Export generator (future)
│   ├── dashboard.tsx    # Dashboard
│   └── settings.tsx     # Settings
│
├── components/          # Reusable React components
│   ├── core/           # Atomic components (Button, Card, Input, etc.)
│   ├── layout/         # Layout components (AppShell, Sidebar, etc.)
│   └── builder/        # Builder-specific components
│
├── lib/                # Utilities and logic
│   ├── builder/
│   │   ├── manifestTypes.ts    # TypeScript types for manifest
│   │   ├── sampleManifest.ts   # Example manifest (Phase 2)
│   │   ├── blockRegistry.ts    # Block definitions (Phase 2)
│   │   ├── themePresets.ts     # Theme preset config (Phase 2)
│   │   ├── modePresets.ts      # Starter mode config (Phase 2)
│   │   ├── validateManifest.ts # Validation logic (Phase 2)
│   │   └── registryHelpers.ts  # Helper functions (Phase 2)
│   │
│   └── utils/
│       ├── cn.ts       # Class name utility
│       ├── format.ts   # Formatting utilities
│       ├── platform.ts # Platform detection
│       └── ids.ts      # ID generation
│
├── theme/             # Design tokens and themes
│   ├── tokens.ts      # Colors, spacing, typography
│   └── themes.ts      # 15 theme definitions
│
└── presets/          # App presets (Phase 2)
    ├── creatorBooking.ts
    ├── productCatalog.ts
    └── ...
```

## Design Principles

### 1. Manifest-Driven
Everything is configured via a JSON manifest (`ProjectManifest`). No hidden configuration.

### 2. Theme-Driven
All styling comes from the theme system. No hardcoded colors or spacing.

### 3. Component-Based
Small, focused, reusable components. No giant "smart" components.

### 4. Type-Safe
TypeScript strict mode throughout. No `any` types.

### 5. No Backend Lock-In
Optional modules only. Core functionality doesn't require external services.

## Key Files

### `src/theme/themes.ts`
Defines all 15 themes. Each theme is a `Theme` interface with colors, radius, shadow, and card style.

### `src/lib/builder/manifestTypes.ts`
Defines `ProjectManifest` structure:
- `appName`, `appType`, `starterMode`
- `navigation`, `screens`, `blocks`
- `features`, `modules`, `metadata`

### `src/app/_layout.tsx`
Root layout that configures Expo Router stack with header styles and navigation options.

### `src/components/core/*.tsx`
Core components:
- **Button** - Variants (primary, secondary, danger, ghost), sizes (sm, md, lg)
- **Card** - Variants (flat, elevated, glass), padding options
- **Input** - Text input with theme integration
- **Section** - Gap-based spacing container
- **Screen** - Safe area + scrolling wrapper

## Data Flow

```
User Interaction
  ↓
Route Handler (app/*.tsx)
  ↓
Component (components/*/*.tsx)
  ↓
Theme/Tokens (src/theme/)
  ↓
React Native Platform (iOS, Android, Web)
```

## Styling Approach

All styling uses:
1. **Theme tokens** from `src/theme/tokens.ts`
2. **Theme definitions** from `src/theme/themes.ts`
3. **React Native StyleSheet** for component styles

No inline styles. No hardcoded values. All theme-driven.

## Adding a New Feature

1. Create a new route in `src/app/mynewfeature.tsx`
2. Use existing components from `src/components/`
3. Import tokens from `src/theme/tokens.ts`
4. Reference the current theme for colors
5. Keep the component small and focused

## Performance Considerations

- Small bundle size (minimal dependencies)
- Lazy component imports for routes
- No unnecessary re-renders
- Platform-specific code via `isWeb`, `isNative` helpers
- Image optimization via Expo

## Browser Compatibility

- Web: Chrome, Firefox, Safari (latest 2 versions)
- iOS: 13+
- Android: 8+

## Dependencies

Core dependencies only:
- `react`, `react-native`
- `expo`, `expo-router`
- TypeScript

No heavy UI libraries required. Build your own or import lightweight ones.

---

See **COMPONENTS.md** for component reference and **THEME_SYSTEM.md** for theme customization.
