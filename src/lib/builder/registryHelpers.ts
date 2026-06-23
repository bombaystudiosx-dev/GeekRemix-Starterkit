import { Block, BLOCK_REGISTRY, getBlocksByAppType } from './blockRegistry';
import { ScreenPreset, SCREEN_PRESETS, getScreensByAppType } from './screenPresets';
import { ProjectManifest } from './manifestTypes';

export function getCompatibleBlocks(appType: string): Block[] {
  return getBlocksByAppType(appType);
}

export function getCompatibleScreens(appType: string): ScreenPreset[] {
  return getScreensByAppType(appType);
}

export function getBlocksForScreen(screenId: string): Block[] {
  const screen = SCREEN_PRESETS[screenId];
  if (!screen) return [];

  return screen.recommendedBlocks
    .map((blockId) => BLOCK_REGISTRY[blockId])
    .filter(Boolean) as Block[];
}

export function canAddBlock(manifest: ProjectManifest, blockId: string): boolean {
  const block = BLOCK_REGISTRY[blockId];
  if (!block) return false;

  // Check if block is compatible with app type
  if (!block.compatibleAppTypes.includes(manifest.appType)) {
    return false;
  }

  // Check if backend is required but not available
  if (block.requiresBackend && !manifest.features.database) {
    return false;
  }

  return true;
}

export function filterBlocksByFeatures(blocks: Block[], features: Record<string, boolean>): Block[] {
  return blocks.filter((block) => {
    if (block.requiresBackend && !features.database) {
      return false;
    }
    return true;
  });
}

export function getStableBlocks(appType: string): Block[] {
  return getBlocksByAppType(appType).filter((block) => block.status === 'stable');
}

export function getBetaBlocks(appType: string): Block[] {
  return getBlocksByAppType(appType).filter((block) => block.status === 'beta');
}

export function getFutureBlocks(appType: string): Block[] {
  return getBlocksByAppType(appType).filter((block) => block.status === 'future');
}

export function getBlocksByCategory(category: Block['category']): Block[] {
  return Object.values(BLOCK_REGISTRY).filter((block) => block.category === category);
}

export function countBlocksByStatus(appType: string) {
  const blocks = getBlocksByAppType(appType);
  return {
    stable: blocks.filter((b) => b.status === 'stable').length,
    beta: blocks.filter((b) => b.status === 'beta').length,
    future: blocks.filter((b) => b.status === 'future').length,
    total: blocks.length
  };
}

export function countScreensByCategory(appType: string) {
  const screens = getScreensByAppType(appType);
  const categories = ['general', 'commerce', 'content', 'dashboard', 'form', 'nav', 'system'] as const;

  const counts = Object.fromEntries(
    categories.map((cat) => [
      cat,
      screens.filter((s) => s.category === cat).length
    ])
  );

  return {
    ...counts,
    total: screens.length
  };
}
