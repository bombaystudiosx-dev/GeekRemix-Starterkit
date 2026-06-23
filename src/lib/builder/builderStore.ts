import { ProjectManifest, FeatureFlags } from './manifestTypes';
import { createBlankManifest, createManifestFromPreset } from './createManifest';
import { validateManifest } from './validateManifest';

export interface BuilderState {
  manifest: ProjectManifest;
  validationErrors: Array<{ field: string; message: string }>;
  isDirty: boolean;
}

export class BuilderStore {
  private state: BuilderState;
  private listeners: Set<(state: BuilderState) => void> = new Set();

  constructor(initialManifest?: ProjectManifest) {
    const manifest = initialManifest || createBlankManifest('My App');
    this.state = {
      manifest,
      validationErrors: validateManifest(manifest),
      isDirty: false
    };
  }

  // Getters
  getState(): BuilderState {
    return this.state;
  }

  getManifest(): ProjectManifest {
    return this.state.manifest;
  }

  getValidationErrors() {
    return this.state.validationErrors;
  }

  isValid(): boolean {
    return this.state.validationErrors.length === 0;
  }

  isDirty(): boolean {
    return this.state.isDirty;
  }

  // Actions
  updateAppName(name: string) {
    this.state.manifest.appName = name;
    this.validate();
    this.markDirty();
  }

  selectPreset(presetId: string) {
    const newManifest = createManifestFromPreset(this.state.manifest.appName, presetId);
    if (newManifest) {
      this.state.manifest = newManifest;
      this.validate();
      this.markDirty();
    }
  }

  selectTheme(themeId: string) {
    this.state.manifest.theme = themeId;
    this.validate();
    this.markDirty();
  }

  toggleScreen(screenId: string) {
    const screens = this.state.manifest.screens;
    const existingIndex = screens.findIndex((s) => s.id === screenId);

    if (existingIndex >= 0) {
      screens.splice(existingIndex, 1);
    } else {
      screens.push({
        id: screenId,
        name: screenId.charAt(0).toUpperCase() + screenId.slice(1),
        route: `/${screenId}`,
        blocks: []
      });
    }

    this.validate();
    this.markDirty();
  }

  toggleBlock(screenId: string, blockId: string) {
    const screen = this.state.manifest.screens.find((s) => s.id === screenId);
    if (!screen) return;

    const blockIndex = screen.blocks.indexOf(blockId);
    if (blockIndex >= 0) {
      screen.blocks.splice(blockIndex, 1);
    } else {
      screen.blocks.push(blockId);
    }

    this.validate();
    this.markDirty();
  }

  toggleFeature(featureName: keyof FeatureFlags) {
    this.state.manifest.features[featureName] = !this.state.manifest.features[featureName];
    this.validate();
    this.markDirty();
  }

  resetBuilder() {
    this.state.manifest = createBlankManifest('My App');
    this.state.isDirty = false;
    this.validate();
    this.notifyListeners();
  }

  // Private helpers
  private validate() {
    this.state.validationErrors = validateManifest(this.state.manifest);
  }

  private markDirty() {
    this.state.isDirty = true;
  }

  private notifyListeners() {
    this.listeners.forEach((listener) => listener(this.state));
  }

  // Subscription
  subscribe(listener: (state: BuilderState) => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  // Save current state (for context)
  getCurrentManifest(): ProjectManifest {
    return JSON.parse(JSON.stringify(this.state.manifest));
  }
}

// Singleton instance for the app
let storeInstance: BuilderStore | null = null;

export function getBuilderStore(): BuilderStore {
  if (!storeInstance) {
    storeInstance = new BuilderStore();
  }
  return storeInstance;
}

export function resetBuilderStore() {
  storeInstance = null;
}
