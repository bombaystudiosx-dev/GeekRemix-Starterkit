export interface Theme {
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

export const geekRemixDark: Theme = {
  id: 'geekremi-dark',
  name: 'GeekRemix Dark',
  dark: true,
  colors: {
    background: '#000000',
    surface: '#0d0d0d',
    surfaceElevated: '#1a1a1a',
    border: '#404040',
    primary: '#00ff66',
    accent: '#cc9966',
    danger: '#ff4444',
    success: '#00ff66',
    warning: '#ffaa00',
    textPrimary: '#ffffff',
    textSecondary: '#b3b3b3',
    textMuted: '#808080',
    glow: 'rgba(0, 255, 102, 0.3)'
  },
  radius: { sm: 4, md: 8, lg: 12, xl: 16 },
  shadow: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.5)',
    md: '0 4px 8px rgba(0, 0, 0, 0.6)',
    lg: '0 8px 16px rgba(0, 0, 0, 0.7)',
    xl: '0 12px 24px rgba(0, 0, 0, 0.8)'
  },
  cardStyle: 'elevated'
};

export const carbonMinimal: Theme = {
  id: 'carbon-minimal',
  name: 'Carbon Minimal',
  dark: true,
  colors: {
    background: '#161616',
    surface: '#262626',
    surfaceElevated: '#393939',
    border: '#525252',
    primary: '#0f62fe',
    accent: '#f1c21b',
    danger: '#da1e28',
    success: '#24a148',
    warning: '#f1c21b',
    textPrimary: '#f4f4f4',
    textSecondary: '#c6c6c6',
    textMuted: '#8d8d8d',
    glow: 'rgba(15, 98, 254, 0.2)'
  },
  radius: { sm: 2, md: 4, lg: 6, xl: 8 },
  shadow: {
    sm: '0 1px 3px rgba(0, 0, 0, 0.3)',
    md: '0 2px 6px rgba(0, 0, 0, 0.4)',
    lg: '0 4px 12px rgba(0, 0, 0, 0.5)',
    xl: '0 6px 18px rgba(0, 0, 0, 0.6)'
  },
  cardStyle: 'flat'
};

export const creatorPink: Theme = {
  id: 'creator-pink',
  name: 'Creator Pink',
  dark: true,
  colors: {
    background: '#0a0a0a',
    surface: '#1a1a1a',
    surfaceElevated: '#2a2a2a',
    border: '#404040',
    primary: '#ff006e',
    accent: '#b537f2',
    danger: '#ff006e',
    success: '#05ffa0',
    warning: '#ffb700',
    textPrimary: '#ffffff',
    textSecondary: '#cccccc',
    textMuted: '#808080',
    glow: 'rgba(255, 0, 110, 0.3)'
  },
  radius: { sm: 6, md: 12, lg: 18, xl: 24 },
  shadow: {
    sm: '0 2px 8px rgba(255, 0, 110, 0.1)',
    md: '0 4px 16px rgba(255, 0, 110, 0.15)',
    lg: '0 8px 32px rgba(255, 0, 110, 0.2)',
    xl: '0 12px 48px rgba(255, 0, 110, 0.25)'
  },
  cardStyle: 'glass'
};

export const luxuryGold: Theme = {
  id: 'luxury-gold',
  name: 'Luxury Gold',
  dark: true,
  colors: {
    background: '#0f0f0f',
    surface: '#1a1a1a',
    surfaceElevated: '#252525',
    border: '#3d3d3d',
    primary: '#d4af37',
    accent: '#c0392b',
    danger: '#e74c3c',
    success: '#27ae60',
    warning: '#f39c12',
    textPrimary: '#f5f5f5',
    textSecondary: '#bfbfbf',
    textMuted: '#808080',
    glow: 'rgba(212, 175, 55, 0.2)'
  },
  radius: { sm: 3, md: 6, lg: 10, xl: 14 },
  shadow: {
    sm: '0 2px 4px rgba(212, 175, 55, 0.1)',
    md: '0 4px 12px rgba(212, 175, 55, 0.15)',
    lg: '0 8px 24px rgba(212, 175, 55, 0.2)',
    xl: '0 12px 36px rgba(212, 175, 55, 0.25)'
  },
  cardStyle: 'elevated'
};

export const redLock: Theme = {
  id: 'red-lock',
  name: 'Red Lock',
  dark: true,
  colors: {
    background: '#1a0000',
    surface: '#330000',
    surfaceElevated: '#4d0000',
    border: '#660000',
    primary: '#ff3333',
    accent: '#ffaa00',
    danger: '#cc0000',
    success: '#00cc66',
    warning: '#ff9900',
    textPrimary: '#ffffff',
    textSecondary: '#e6e6e6',
    textMuted: '#999999',
    glow: 'rgba(255, 51, 51, 0.4)'
  },
  radius: { sm: 2, md: 4, lg: 8, xl: 12 },
  shadow: {
    sm: '0 1px 3px rgba(255, 51, 51, 0.2)',
    md: '0 4px 8px rgba(255, 51, 51, 0.3)',
    lg: '0 8px 16px rgba(255, 51, 51, 0.4)',
    xl: '0 12px 24px rgba(255, 51, 51, 0.5)'
  },
  cardStyle: 'flat'
};

export const cleanSaaS: Theme = {
  id: 'clean-saas',
  name: 'Clean SaaS',
  dark: false,
  colors: {
    background: '#ffffff',
    surface: '#f8f9fa',
    surfaceElevated: '#ffffff',
    border: '#e1e4e8',
    primary: '#0969da',
    accent: '#9e6a03',
    danger: '#da3633',
    success: '#1a7f0f',
    warning: '#bf8700',
    textPrimary: '#24292e',
    textSecondary: '#57606a',
    textMuted: '#8c959a',
    glow: 'rgba(9, 105, 218, 0.1)'
  },
  radius: { sm: 4, md: 6, lg: 8, xl: 12 },
  shadow: {
    sm: '0 1px 3px rgba(0, 0, 0, 0.05)',
    md: '0 4px 8px rgba(0, 0, 0, 0.1)',
    lg: '0 8px 16px rgba(0, 0, 0, 0.15)',
    xl: '0 12px 24px rgba(0, 0, 0, 0.2)'
  },
  cardStyle: 'flat'
};

export const terminalGreen: Theme = {
  id: 'terminal-green',
  name: 'Terminal Green',
  dark: true,
  colors: {
    background: '#001a00',
    surface: '#003300',
    surfaceElevated: '#004d00',
    border: '#006600',
    primary: '#00ff00',
    accent: '#ffff00',
    danger: '#ff6666',
    success: '#00ff00',
    warning: '#ffff00',
    textPrimary: '#00ff00',
    textSecondary: '#66ff66',
    textMuted: '#33aa33',
    glow: 'rgba(0, 255, 0, 0.4)'
  },
  radius: { sm: 2, md: 4, lg: 6, xl: 8 },
  shadow: {
    sm: '0 0 4px rgba(0, 255, 0, 0.2)',
    md: '0 0 8px rgba(0, 255, 0, 0.3)',
    lg: '0 0 16px rgba(0, 255, 0, 0.4)',
    xl: '0 0 24px rgba(0, 255, 0, 0.5)'
  },
  cardStyle: 'flat'
};

export const midnightPurple: Theme = {
  id: 'midnight-purple',
  name: 'Midnight Purple',
  dark: true,
  colors: {
    background: '#0a0012',
    surface: '#1a0033',
    surfaceElevated: '#2a0052',
    border: '#4a0088',
    primary: '#bb86fc',
    accent: '#03dac6',
    danger: '#ff5252',
    success: '#03dac6',
    warning: '#ffb74d',
    textPrimary: '#ffffff',
    textSecondary: '#e0e0e0',
    textMuted: '#9e9e9e',
    glow: 'rgba(187, 134, 252, 0.3)'
  },
  radius: { sm: 4, md: 8, lg: 12, xl: 16 },
  shadow: {
    sm: '0 2px 8px rgba(187, 134, 252, 0.1)',
    md: '0 4px 16px rgba(187, 134, 252, 0.15)',
    lg: '0 8px 32px rgba(187, 134, 252, 0.2)',
    xl: '0 12px 48px rgba(187, 134, 252, 0.25)'
  },
  cardStyle: 'glass'
};

export const oceanGlass: Theme = {
  id: 'ocean-glass',
  name: 'Ocean Glass',
  dark: true,
  colors: {
    background: '#001a33',
    surface: '#0d3b66',
    surfaceElevated: '#1a5fa0',
    border: '#2b7ab8',
    primary: '#00d9ff',
    accent: '#ff6b9d',
    danger: '#ff4757',
    success: '#00d9ff',
    warning: '#ffa502',
    textPrimary: '#ffffff',
    textSecondary: '#e0e0e0',
    textMuted: '#a0a0a0',
    glow: 'rgba(0, 217, 255, 0.3)'
  },
  radius: { sm: 8, md: 12, lg: 16, xl: 24 },
  shadow: {
    sm: '0 4px 12px rgba(0, 217, 255, 0.1)',
    md: '0 8px 24px rgba(0, 217, 255, 0.15)',
    lg: '0 12px 40px rgba(0, 217, 255, 0.2)',
    xl: '0 16px 56px rgba(0, 217, 255, 0.25)'
  },
  cardStyle: 'glass'
};

export const desertClay: Theme = {
  id: 'desert-clay',
  name: 'Desert Clay',
  dark: true,
  colors: {
    background: '#2a1810',
    surface: '#3d2817',
    surfaceElevated: '#523620',
    border: '#6d4a31',
    primary: '#d4a574',
    accent: '#e8b4a8',
    danger: '#c85a54',
    success: '#b8a048',
    warning: '#d4995f',
    textPrimary: '#f5e6d3',
    textSecondary: '#d4b5a0',
    textMuted: '#a89480',
    glow: 'rgba(212, 165, 116, 0.2)'
  },
  radius: { sm: 3, md: 6, lg: 9, xl: 12 },
  shadow: {
    sm: '0 2px 6px rgba(0, 0, 0, 0.3)',
    md: '0 4px 12px rgba(0, 0, 0, 0.4)',
    lg: '0 8px 24px rgba(0, 0, 0, 0.5)',
    xl: '0 12px 36px rgba(0, 0, 0, 0.6)'
  },
  cardStyle: 'elevated'
};

export const softStudio: Theme = {
  id: 'soft-studio',
  name: 'Soft Studio',
  dark: false,
  colors: {
    background: '#faf9f7',
    surface: '#f5f3f0',
    surfaceElevated: '#ffffff',
    border: '#ede9e4',
    primary: '#d6a8a0',
    accent: '#b8a08f',
    danger: '#d86c6c',
    success: '#a8c9a8',
    warning: '#e5b97e',
    textPrimary: '#3d3d3d',
    textSecondary: '#666666',
    textMuted: '#999999',
    glow: 'rgba(214, 168, 160, 0.1)'
  },
  radius: { sm: 6, md: 10, lg: 14, xl: 18 },
  shadow: {
    sm: '0 2px 8px rgba(0, 0, 0, 0.04)',
    md: '0 4px 16px rgba(0, 0, 0, 0.06)',
    lg: '0 8px 32px rgba(0, 0, 0, 0.08)',
    xl: '0 12px 48px rgba(0, 0, 0, 0.1)'
  },
  cardStyle: 'flat'
};

export const neonArcade: Theme = {
  id: 'neon-arcade',
  name: 'Neon Arcade',
  dark: true,
  colors: {
    background: '#0a0015',
    surface: '#16002b',
    surfaceElevated: '#220040',
    border: '#4a0080',
    primary: '#ff00ff',
    accent: '#00ffff',
    danger: '#ff0055',
    success: '#00ff88',
    warning: '#ffff00',
    textPrimary: '#ffffff',
    textSecondary: '#ffccff',
    textMuted: '#ff00ff',
    glow: 'rgba(255, 0, 255, 0.5)'
  },
  radius: { sm: 2, md: 4, lg: 8, xl: 12 },
  shadow: {
    sm: '0 0 8px rgba(255, 0, 255, 0.3)',
    md: '0 0 16px rgba(255, 0, 255, 0.4)',
    lg: '0 0 32px rgba(255, 0, 255, 0.5)',
    xl: '0 0 48px rgba(255, 0, 255, 0.6)'
  },
  cardStyle: 'glass'
};

export const whiteLabelLight: Theme = {
  id: 'white-label-light',
  name: 'White Label Light',
  dark: false,
  colors: {
    background: '#ffffff',
    surface: '#f5f5f5',
    surfaceElevated: '#ffffff',
    border: '#e0e0e0',
    primary: '#333333',
    accent: '#666666',
    danger: '#d32f2f',
    success: '#388e3c',
    warning: '#f57c00',
    textPrimary: '#212121',
    textSecondary: '#555555',
    textMuted: '#999999',
    glow: 'rgba(0, 0, 0, 0.05)'
  },
  radius: { sm: 4, md: 8, lg: 12, xl: 16 },
  shadow: {
    sm: '0 1px 3px rgba(0, 0, 0, 0.08)',
    md: '0 4px 8px rgba(0, 0, 0, 0.12)',
    lg: '0 8px 16px rgba(0, 0, 0, 0.16)',
    xl: '0 12px 24px rgba(0, 0, 0, 0.2)'
  },
  cardStyle: 'flat'
};

export const founderBlue: Theme = {
  id: 'founder-blue',
  name: 'Founder Blue',
  dark: true,
  colors: {
    background: '#0d1b2a',
    surface: '#1a2f4a',
    surfaceElevated: '#2a4568',
    border: '#3d5a87',
    primary: '#5ba3ff',
    accent: '#ffa500',
    danger: '#ff6b6b',
    success: '#51cf66',
    warning: '#ffd93d',
    textPrimary: '#ffffff',
    textSecondary: '#d4d4d4',
    textMuted: '#8a9ab5',
    glow: 'rgba(91, 163, 255, 0.2)'
  },
  radius: { sm: 4, md: 8, lg: 12, xl: 16 },
  shadow: {
    sm: '0 2px 8px rgba(91, 163, 255, 0.1)',
    md: '0 4px 16px rgba(91, 163, 255, 0.15)',
    lg: '0 8px 32px rgba(91, 163, 255, 0.2)',
    xl: '0 12px 48px rgba(91, 163, 255, 0.25)'
  },
  cardStyle: 'elevated'
};

export const forestCalm: Theme = {
  id: 'forest-calm',
  name: 'Forest Calm',
  dark: true,
  colors: {
    background: '#0d1f15',
    surface: '#1a3a2a',
    surfaceElevated: '#2a5540',
    border: '#3d7056',
    primary: '#4ade80',
    accent: '#cbd5e0',
    danger: '#f87171',
    success: '#4ade80',
    warning: '#fbbf24',
    textPrimary: '#f1f5f9',
    textSecondary: '#d1d5db',
    textMuted: '#9ca3af',
    glow: 'rgba(74, 222, 128, 0.2)'
  },
  radius: { sm: 6, md: 12, lg: 16, xl: 20 },
  shadow: {
    sm: '0 2px 8px rgba(74, 222, 128, 0.08)',
    md: '0 4px 16px rgba(74, 222, 128, 0.12)',
    lg: '0 8px 32px rgba(74, 222, 128, 0.16)',
    xl: '0 12px 48px rgba(74, 222, 128, 0.2)'
  },
  cardStyle: 'glass'
};

export const monoInk: Theme = {
  id: 'mono-ink',
  name: 'Mono Ink',
  dark: true,
  colors: {
    background: '#111111',
    surface: '#1a1a1a',
    surfaceElevated: '#262626',
    border: '#404040',
    primary: '#ffffff',
    accent: '#888888',
    danger: '#ff6b6b',
    success: '#6bffb6',
    warning: '#ffb86b',
    textPrimary: '#ffffff',
    textSecondary: '#d0d0d0',
    textMuted: '#808080',
    glow: 'rgba(255, 255, 255, 0.1)'
  },
  radius: { sm: 3, md: 6, lg: 9, xl: 12 },
  shadow: {
    sm: '0 1px 3px rgba(0, 0, 0, 0.5)',
    md: '0 4px 8px rgba(0, 0, 0, 0.6)',
    lg: '0 8px 16px rgba(0, 0, 0, 0.7)',
    xl: '0 12px 24px rgba(0, 0, 0, 0.8)'
  },
  cardStyle: 'flat'
};

export const THEME_PRESETS: Record<string, Theme> = {
  [geekRemixDark.id]: geekRemixDark,
  [carbonMinimal.id]: carbonMinimal,
  [creatorPink.id]: creatorPink,
  [luxuryGold.id]: luxuryGold,
  [redLock.id]: redLock,
  [cleanSaaS.id]: cleanSaaS,
  [terminalGreen.id]: terminalGreen,
  [midnightPurple.id]: midnightPurple,
  [oceanGlass.id]: oceanGlass,
  [desertClay.id]: desertClay,
  [softStudio.id]: softStudio,
  [neonArcade.id]: neonArcade,
  [whiteLabelLight.id]: whiteLabelLight,
  [founderBlue.id]: founderBlue,
  [forestCalm.id]: forestCalm,
  [monoInk.id]: monoInk
};
