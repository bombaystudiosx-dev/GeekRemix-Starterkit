import { THEME_PRESETS } from '@/theme/themes';

export function getThemePresets() {
  return Object.values(THEME_PRESETS);
}

export function getThemePreset(id: string) {
  return THEME_PRESETS[id];
}

export function getThemeNames() {
  return Object.values(THEME_PRESETS).map((theme) => ({ id: theme.id, name: theme.name }));
}

export function filterThemesByDarkMode(darkMode: boolean = true) {
  return Object.values(THEME_PRESETS).filter((theme) => theme.dark === darkMode);
}
