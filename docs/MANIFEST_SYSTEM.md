# Manifest System

## What is a Manifest?

A **manifest** is a JSON object that defines your entire app structure:
- App name, type, and mode
- All screens and their routes
- All blocks (UI components) used
- Feature flags (what's enabled/disabled)
- Theme choice
- Navigation style

It's the single source of truth for your app.

## Manifest Structure

```typescript
interface ProjectManifest {
  appName: string;                    // "My App"
  appType: AppType;                   // "mobile" | "web" | "dashboard" etc.
  starterMode: StarterMode;           // "mobile-app" | "builder-mode" etc.
  description: string;                // "A brief description"
  theme: string;                      // "geekremi-dark" (theme ID)
  
  navigation: Navigation;             // How to navigate (tab bar, drawer, etc.)
  
  screens: Screen[];                  // List of screens
  
  features: FeatureFlags;             // What's enabled
  
  modules: string[];                  // Optional modules to install
  
  metadata: ProjectMetadata;          // Created date, version, etc.
  
  exportReady: boolean;               // Can be exported to code
}
```

## Example Manifest

```json
{
  "appName": "Creator Booking",
  "appType": "mobile",
  "starterMode": "creator-tool",
  "description": "A booking app for creators",
  "theme": "creator-pink",
  
  "navigation": {
    "style": "tab-bar",
    "showHeader": true,
    "showTabBar": true,
    "screens": ["home", "services", "booking", "profile"]
  },
  
  "screens": [
    {
      "id": "home",
      "name": "Home",
      "route": "/",
      "blocks": ["hero", "serviceList", "testimonial"],
      "title": "Welcome"
    },
    {
      "id": "services",
      "name": "Services",
      "route": "/services",
      "blocks": ["serviceGrid", "filterBar"],
      "title": "My Services"
    }
  ],
  
  "features": {
    "forms": true,
    "gallery": true,
    "payments": false,
    "auth": false,
    "database": false,
    "ai": false,
    "analytics": false,
    "notifications": false,
    "fileUpload": false,
    "messaging": false,
    "exportGenerator": false
  },
  
  "modules": [],
  
  "metadata": {
    "createdAt": "2026-02-27T00:00:00Z",
    "updatedAt": "2026-02-27T00:00:00Z",
    "version": "0.1.0",
    "builder": "GeekRemix-Starterkit"
  },
  
  "exportReady": false
}
```

## App Types

- `mobile` - Mobile app (iOS/Android)
- `web` - Web app
- `builder` - App builder/no-code tool
- `dashboard` - Admin/analytics dashboard
- `portal` - Client portal
- `creator-tool` - Creator/maker tool
- `booking` - Booking/scheduling app
- `catalog` - Product/content catalog
- `internal` - Internal tool

## Starter Modes

12 modes for different use cases:
- `mobile-app` - Native mobile app
- `builder-mode` - Builder/no-code
- `workstation-mode` - Desktop workstation
- `client-portal` - Client-facing portal
- `creator-tool` - Creator/artist tool
- `saas-dashboard` - SaaS metrics dashboard
- `catalog-mode` - Product/content catalog
- `lead-capture` - Landing page + forms
- `portfolio` - Portfolio/showcase
- `ai-workflow` - AI-powered tool
- `local-business` - Local service site
- `internal-tool` - Internal ops tool

## Feature Flags

Control what features are enabled:

```typescript
interface FeatureFlags {
  forms: boolean;           // Form components available
  gallery: boolean;         // Gallery/image blocks
  payments: boolean;        // Stripe integration
  auth: boolean;           // User authentication
  database: boolean;       // Database operations
  ai: boolean;             // AI/LLM features
  analytics: boolean;      // Event tracking
  notifications: boolean;  // Push notifications
  fileUpload: boolean;     // File uploads
  messaging: boolean;      // Messaging/chat
  exportGenerator: boolean;// Code export
}
```

When a flag is `false`, those components/features are hidden or disabled in the UI.

## Screens

Each screen is a page in your app:

```typescript
interface Screen {
  id: string;              // "home"
  name: string;            // "Home"
  route: string;           // "/" or "/home"
  blocks: string[];        // ["hero", "cta", "testimonial"]
  title?: string;          // Page title
}
```

**Example screens**:
- Home
- Services
- Booking
- Gallery
- Contact
- Product Detail
- Dashboard
- Profile
- Settings

## Blocks

Blocks are reusable UI components placed on screens.

**Available blocks** (Phase 2):
- `hero` - Hero section with image/text
- `cta` - Call-to-action button
- `serviceList` - List of services
- `bookingForm` - Booking form
- `gallery` - Image gallery
- `testimonial` - Testimonial/review
- `stats` - Stats/metrics cards
- `productGrid` - Product grid
- And 20+ more...

Each block:
- Has a unique ID
- Belongs to a category
- Works with certain app types
- Can be configured with props

## Creating a Manifest (Phase 2)

In the Builder route, you'll:
1. Enter app name and choose type
2. Select a starter mode
3. Pick a theme
4. Select screens to include
5. Choose blocks for each screen
6. Enable/disable features
7. View the manifest JSON
8. Save it locally or export

## Validating a Manifest

The `validateManifest()` function checks:
- App name is not empty
- Theme exists in THEME_PRESETS
- All screens have valid IDs
- All blocks exist in block registry
- No backend blocks used without required flags
- exportReady only true when export is connected

Example:
```typescript
import { validateManifest } from '@/lib/builder/validateManifest';

const errors = validateManifest(manifest);
if (errors.length > 0) {
  console.error('Invalid manifest:', errors);
}
```

## Using a Manifest

Once you have a manifest, your app can:
1. Render screens based on manifest
2. Apply theme colors automatically
3. Show/hide blocks based on features
4. Generate navigation from screen list
5. Export to code (future)

## Presets

**Presets** are pre-built manifests for common app types:
- Creator Booking
- Product Catalog
- SaaS Dashboard
- Client Portal
- AI Workflow Tool
- And 10+ more...

You can load a preset and customize it.

## Metadata

Tracking info:
```typescript
interface ProjectMetadata {
  createdAt: string;      // ISO timestamp
  updatedAt: string;      // ISO timestamp
  version: string;        // "0.1.0"
  builder: string;        // "GeekRemix-Starterkit"
}
```

## Export Ready

`exportReady: true` means the app is ready to be exported to code.

Currently, this is always `false` (export is a future layer).

---

See **PRESETS.md** for preset definitions and **MODULES.md** for optional modules.
