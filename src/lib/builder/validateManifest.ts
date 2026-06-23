import { ProjectManifest } from './manifestTypes';
import { SCREEN_PRESETS } from './screenPresets';
import { BLOCK_REGISTRY } from './blockRegistry';
import { THEME_PRESETS } from '@/theme/themes';
import { MODE_PRESETS } from './modePresets';

export interface ValidationError {
  field: string;
  message: string;
}

export function validateManifest(manifest: ProjectManifest): ValidationError[] {
  const errors: ValidationError[] = [];

  // Check app name
  if (!manifest.appName || manifest.appName.trim().length === 0) {
    errors.push({ field: 'appName', message: 'App name is required' });
  }

  // Check app type
  if (!manifest.appType || manifest.appType.length === 0) {
    errors.push({ field: 'appType', message: 'App type is required' });
  }

  // Check starter mode
  if (!manifest.starterMode || !MODE_PRESETS[manifest.starterMode]) {
    errors.push({ field: 'starterMode', message: `Invalid or missing starter mode: ${manifest.starterMode}` });
  }

  // Check theme
  if (!manifest.theme || !THEME_PRESETS[manifest.theme]) {
    errors.push({ field: 'theme', message: `Invalid or missing theme: ${manifest.theme}` });
  }

  // Check screens
  if (!manifest.screens || manifest.screens.length === 0) {
    errors.push({ field: 'screens', message: 'At least one screen is required' });
  } else {
    manifest.screens.forEach((screen) => {
      if (!SCREEN_PRESETS[screen.id]) {
        errors.push({ field: `screens.${screen.id}`, message: `Unknown screen type: ${screen.id}` });
      }
      if (!screen.blocks || screen.blocks.length === 0) {
        errors.push({ field: `screens.${screen.id}.blocks`, message: `Screen "${screen.id}" has no blocks` });
      } else {
        screen.blocks.forEach((blockId) => {
          if (!BLOCK_REGISTRY[blockId]) {
            errors.push({ field: `screens.${screen.id}.blocks`, message: `Unknown block: ${blockId}` });
          }
        });
      }
    });
  }

  // Check backend blocks vs features
  manifest.screens.forEach((screen) => {
    screen.blocks.forEach((blockId) => {
      const block = BLOCK_REGISTRY[blockId];
      if (block && block.requiresBackend) {
        const hasRequiredFeature = (
          (blockId.includes('form') && manifest.features.forms) ||
          (blockId.includes('task') && manifest.features.database) ||
          (blockId.includes('client') && manifest.features.database) ||
          (blockId.includes('analytics') && manifest.features.analytics) ||
          (blockId.includes('automation') && manifest.features.ai) ||
          (blockId.includes('locked') && manifest.features.auth)
        );

        if (!hasRequiredFeature && !manifest.features.database) {
          // warn but don't error - it's preview mode
          console.warn(
            `Block "${blockId}" requires backend but no relevant feature flag is enabled`
          );
        }
      }
    });
  });

  return errors;
}

export function isManifestValid(manifest: ProjectManifest): boolean {
  return validateManifest(manifest).length === 0;
}

export function getValidationSummary(errors: ValidationError[]): string {
  if (errors.length === 0) return 'Manifest is valid ✓';
  if (errors.length === 1) return `1 validation error`;
  return `${errors.length} validation errors`;
}
