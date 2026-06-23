/**
 * Metallic V1 Builder Skin
 * Premium AI app factory command center
 * Deep graphite/black, electric green glow, copper accents
 */

import { colors, spacing, typography, effects } from '../tokens';

export const mv1Skin = {
  // Core brand colors
  brand: {
    primary: colors.primary, // #00ff66 - electric green
    primaryDark: colors.primaryDark, // #00cc52
    secondary: colors.accent, // #cc9966 - copper
    danger: colors.danger, // #ff4444 - dark red (locked layers)
    success: colors.success,
    warning: colors.warning,
  },

  // Background layers
  background: {
    deepest: colors.metalDark, // #0d0d0d - base
    deep: colors.graphite, // #1a1a1a - main bg
    elevated: colors.surface, // #262626 - cards, panels
    light: colors.surfaceLight, // #333333 - hover states
    floating: colors.surfaceElevated, // #1a1a1a - overlays
  },

  // Text hierarchy
  text: {
    primary: colors.textPrimary, // #ffffff - main text
    secondary: colors.textSecondary, // #b3b3b3 - supporting text
    muted: colors.textMuted, // #808080 - disabled, faint
    accent: colors.primary, // #00ff66 - highlighted text
    danger: colors.danger, // #ff4444 - errors, warnings
  },

  // Component-specific
  border: {
    dim: '#1a1a1a', // subtle borders
    default: colors.border, // #404040 - normal
    active: colors.primary, // #00ff66 - focused
    danger: colors.danger, // #ff4444 - error states
  },

  // Interactive states
  interactive: {
    hoverBg: colors.surfaceLight, // #333333
    activeBg: colors.surface, // #262626
    disabledOpacity: 0.4,
    hoverOpacity: 0.8,
  },

  // Accent glow for premium feel
  glow: {
    primary: 'rgba(0, 255, 102, 0.2)', // green glow
    secondary: 'rgba(204, 153, 102, 0.1)', // copper glow
    accent: 'rgba(255, 68, 68, 0.15)', // red glow
  },

  // Spacing (reuse from tokens)
  spacing,

  // Typography (reuse from tokens)
  typography,

  // Effects (reuse from tokens)
  effects: {
    ...effects,
    // MV1-specific shadows
    glowSm: '0 0 8px rgba(0, 255, 102, 0.15)',
    glowMd: '0 0 16px rgba(0, 255, 102, 0.25)',
    glowLg: '0 0 24px rgba(0, 255, 102, 0.35)',
  },

  // Component variants
  variants: {
    button: {
      primary: {
        bg: colors.primary,
        text: colors.metalDark,
        hover: colors.primaryDark,
      },
      secondary: {
        bg: 'transparent',
        text: colors.primary,
        border: colors.primary,
        hover: colors.surfaceLight,
      },
      danger: {
        bg: colors.danger,
        text: '#ffffff',
        hover: '#ff6666',
      },
      disabled: {
        bg: colors.surfaceLight,
        text: colors.textMuted,
        opacity: 0.5,
      },
    },
    card: {
      default: {
        bg: colors.surface,
        border: colors.border,
      },
      elevated: {
        bg: colors.surfaceLight,
        border: colors.primary,
        shadow: 'glow',
      },
      interactive: {
        bg: colors.surface,
        border: colors.border,
        hover: colors.surfaceLight,
      },
    },
    pill: {
      active: {
        bg: colors.primary,
        text: colors.metalDark,
      },
      inactive: {
        bg: colors.surface,
        text: colors.textSecondary,
      },
      locked: {
        bg: 'transparent',
        text: colors.danger,
        border: colors.danger,
      },
    },
  },
};

export type MV1Skin = typeof mv1Skin;
