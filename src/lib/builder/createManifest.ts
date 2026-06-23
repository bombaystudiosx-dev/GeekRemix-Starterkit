import { ProjectManifest } from './manifestTypes';
import { getAppTypePreset } from './appTypePresets';

export function createManifestFromPreset(
  appName: string,
  presetId: string
): ProjectManifest | null {
  const preset = getAppTypePreset(presetId);
  if (!preset) return null;

  return {
    appName,
    appType: preset.defaultTheme.includes('clean') ? 'web' : 'mobile',
    starterMode: preset.starterMode as any,
    description: preset.description,
    theme: preset.defaultTheme,
    navigation: {
      style: 'stack',
      showHeader: true,
      showTabBar: false,
      screens: preset.recommendedScreens
    },
    screens: preset.recommendedScreens.map((screenId) => ({
      id: screenId,
      name: screenId.charAt(0).toUpperCase() + screenId.slice(1).replace('-', ' '),
      route: `/${screenId}`,
      blocks: []
    })),
    features: {
      forms: preset.featureFlags.forms ?? true,
      gallery: preset.featureFlags.gallery ?? false,
      payments: preset.featureFlags.payments ?? false,
      auth: preset.featureFlags.auth ?? false,
      database: preset.featureFlags.database ?? false,
      ai: preset.featureFlags.ai ?? false,
      analytics: preset.featureFlags.analytics ?? false,
      notifications: false,
      fileUpload: false,
      messaging: false,
      exportGenerator: false
    },
    modules: [],
    metadata: {
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: '0.1.0',
      builder: 'GeekRemix-Starterkit'
    },
    exportReady: false
  };
}

export function createBlankManifest(appName: string): ProjectManifest {
  return {
    appName,
    appType: 'mobile',
    starterMode: 'mobile-app',
    description: 'New app',
    theme: 'geekremi-dark',
    navigation: {
      style: 'stack',
      showHeader: true,
      showTabBar: false,
      screens: ['home']
    },
    screens: [
      {
        id: 'home',
        name: 'Home',
        route: '/',
        blocks: ['hero']
      }
    ],
    features: {
      forms: true,
      gallery: false,
      payments: false,
      auth: false,
      database: false,
      ai: false,
      analytics: false,
      notifications: false,
      fileUpload: false,
      messaging: false,
      exportGenerator: false
    },
    modules: [],
    metadata: {
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: '0.1.0',
      builder: 'GeekRemix-Starterkit'
    },
    exportReady: false
  };
}
