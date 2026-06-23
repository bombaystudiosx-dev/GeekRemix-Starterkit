# Theme System

## Overview

GeekRemix-Starterkit includes **15 premium themes** out of the box. All styling is **theme-driven**—colors, typography, spacing, and effects.

## Available Themes

1. **GeekRemix Dark** - Black metal + electric green primary
2. **Carbon Minimal** - Minimal corporate style
3. **Creator Pink** - Vibrant pink + purple accents
4. **Luxury Gold** - Gold + burgundy for upscale apps
5. **Red Lock** - Bold red + dark background
6. **Clean SaaS** - Light background for SaaS apps
7. **Terminal Green** - Hacker/terminal aesthetic
8. **Midnight Purple** - Purple + cyan for dark apps
9. **Ocean Glass** - Blue ocean + glass morphism
10. **Desert Clay** - Warm earthy tones
11. **Soft Studio** - Minimal light theme
12. **Neon Arcade** - Bright neon on dark
13. **White Label Light** - Neutral light theme
14. **Founder Blue** - Blue + orange accents
15. **Forest Calm** - Green + calming colors

## Using a Theme

```typescript
import { THEME_PRESETS } from '@/theme/themes';

// Get a theme
const theme = THEME_PRESETS['creator-pink'];

// Access colors
const primaryColor = theme.colors.primary;
const bgColor = theme.colors.background;
```

## Theme Structure

Each theme is a `Theme` interface:

```typescript
interface Theme {
  id: string;
  name: string;
  dark: boolean;
  colors: {
    background: string;
    surface: string;
    surfaceElevated: string;
    border: string;
    primary: string;
    accent: string;
    danger: string;
    success: string;
    warning: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    glow: string;
  };
  radius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  shadow: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  cardStyle: 'flat' | 'elevated' | 'glass';
}
```

## Creating a Custom Theme

Add to `src/theme/themes.ts`:

```typescript
export const myCustomTheme: Theme = {
  id: 'my-custom',
  name: 'My Custom Theme',
  dark: true,
  colors: {
    background: '#1a1a1a',
    surface: '#262626',
    surfaceElevated: '#333333',
    border: '#404040',
    primary: '#ff00ff',
    accent: '#00ff00',
    danger: '#ff0000',
    success: '#00ff00',
    warning: '#ffff00',
    textPrimary: '#ffffff',
    textSecondary: '#cccccc',
    textMuted: '#666666',
    glow: 'rgba(255, 0, 255, 0.3)'
  },
  radius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16
  },
  shadow: {
    sm: '0 2px 8px rgba(0, 0, 0, 0.3)',
    md: '0 4px 16px rgba(0, 0, 0, 0.4)',
    lg: '0 8px 32px rgba(0, 0, 0, 0.5)',
    xl: '0 12px 48px rgba(0, 0, 0, 0.6)'
  },
  cardStyle: 'elevated'
};

// Register it
export const THEME_PRESETS: Record<string, Theme> = {
  // ... existing themes
  [myCustomTheme.id]: myCustomTheme
};
```

## Using Theme in Components

```typescript
import { colors, spacing, effects } from '@/theme/tokens';

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    backgroundColor: colors.metalDark
  },
  title: {
    fontSize: 24,
    color: colors.primary,
    fontWeight: '600'
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: effects.borderRadiusLg
  }
});
```

## Switching Themes at Runtime

(Coming in Phase 2 - Theme switcher in Settings)

For now, themes are static and selected at build time. Future updates will support dynamic theme switching.

## Design Guidelines

When creating a custom theme:

1. **Choose a clear palette** - 2-3 main colors
2. **Ensure contrast** - Text must be readable
3. **Consider the mood** - Professional vs. playful vs. minimal
4. **Test both light and dark** - If supporting both
5. **Use consistent spacing** - Radius and shadow should match the vibe

## Color Naming

- **background**: Main background color
- **surface**: Card/container background
- **surfaceElevated**: Higher elevation cards
- **border**: Dividers and borders
- **primary**: Main brand color
- **accent**: Secondary brand color
- **danger**: Destructive actions (red-ish)
- **success**: Positive actions (green-ish)
- **warning**: Warnings (yellow-ish)
- **textPrimary**: Main text
- **textSecondary**: Secondary text
- **textMuted**: Disabled/muted text
- **glow**: Glowing effects for primary color

## Token Hierarchy

1. **Tokens** (`src/theme/tokens.ts`) - Raw values
2. **Themes** (`src/theme/themes.ts`) - Named themes using tokens
3. **Components** - Use tokens directly, never hardcode

Example:
```typescript
// Token (reusable)
export const colors = {
  primary: '#00ff66'
};

// Theme (organized)
export const geekRemixDark: Theme = {
  colors: {
    primary: colors.primary
  }
};

// Component (uses theme)
<View style={{ backgroundColor: colors.primary }} />
```

---

See **COMPONENTS.md** for component reference and **ARCHITECTURE.md** for folder structure.
