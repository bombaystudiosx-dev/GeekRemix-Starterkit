import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ProjectManifest, FeatureFlags, AppType } from './manifestTypes';
import { createBlankManifest, createManifestFromPreset } from './createManifest';
import { validateManifest, ValidationError } from './validateManifest';

export interface BuilderContextType {
  manifest: ProjectManifest;
  validationErrors: ValidationError[];
  isValid: boolean;
  isDirty: boolean;

  // Actions
  updateAppName: (name: string) => void;
  updateAppDescription: (desc: string) => void;
  selectPreset: (presetId: string) => void;
  selectTheme: (themeId: string) => void;
  selectStarterMode: (modeId: string) => void;
  selectAppType: (appType: string) => void;

  toggleScreen: (screenId: string) => void;
  toggleBlock: (screenId: string, blockId: string) => void;
  toggleFeature: (featureName: keyof FeatureFlags) => void;

  resetBuilder: () => void;
  loadManifest: (manifest: ProjectManifest) => void;
}

const BuilderContext = createContext<BuilderContextType | undefined>(undefined);

export function BuilderProvider({ children }: { children: ReactNode }) {
  const [manifest, setManifest] = useState<ProjectManifest>(() =>
    createBlankManifest('My App')
  );
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
  const [isDirty, setIsDirty] = useState(false);

  const validate = useCallback((m: ProjectManifest) => {
    setValidationErrors(validateManifest(m));
  }, []);

  const updateAppName = useCallback((name: string) => {
    setManifest((prev) => {
      const updated = { ...prev, appName: name };
      validate(updated);
      setIsDirty(true);
      return updated;
    });
  }, [validate]);

  const updateAppDescription = useCallback((desc: string) => {
    setManifest((prev) => {
      const updated = { ...prev, description: desc };
      validate(updated);
      setIsDirty(true);
      return updated;
    });
  }, [validate]);

  const selectPreset = useCallback((presetId: string) => {
    const newManifest = createManifestFromPreset(manifest.appName, presetId);
    if (newManifest) {
      setManifest(newManifest);
      validate(newManifest);
      setIsDirty(true);
    }
  }, [manifest.appName, validate]);

  const selectTheme = useCallback((themeId: string) => {
    setManifest((prev) => {
      const updated = { ...prev, theme: themeId };
      validate(updated);
      setIsDirty(true);
      return updated;
    });
  }, [validate]);

  const selectStarterMode = useCallback((modeId: string) => {
    setManifest((prev) => {
      const updated = { ...prev, starterMode: modeId as any };
      validate(updated);
      setIsDirty(true);
      return updated;
    });
  }, [validate]);

  const selectAppType = useCallback((appType: string) => {
    setManifest((prev) => {
      const updated = { ...prev, appType: appType as AppType };
      validate(updated);
      setIsDirty(true);
      return updated;
    });
  }, [validate]);

  const toggleScreen = useCallback((screenId: string) => {
    setManifest((prev) => {
      const updated = { ...prev };
      const screenIndex = updated.screens.findIndex((s) => s.id === screenId);

      if (screenIndex >= 0) {
        updated.screens.splice(screenIndex, 1);
      } else {
        updated.screens.push({
          id: screenId,
          name: screenId.charAt(0).toUpperCase() + screenId.slice(1).replace(/-/g, ' '),
          route: `/${screenId}`,
          blocks: []
        });
      }

      validate(updated);
      setIsDirty(true);
      return updated;
    });
  }, [validate]);

  const toggleBlock = useCallback((screenId: string, blockId: string) => {
    setManifest((prev) => {
      const updated = { ...prev };
      const screen = updated.screens.find((s) => s.id === screenId);
      if (!screen) return prev;

      const blockIndex = screen.blocks.indexOf(blockId);
      if (blockIndex >= 0) {
        screen.blocks.splice(blockIndex, 1);
      } else {
        screen.blocks.push(blockId);
      }

      validate(updated);
      setIsDirty(true);
      return updated;
    });
  }, [validate]);

  const toggleFeature = useCallback((featureName: keyof FeatureFlags) => {
    setManifest((prev) => {
      const updated = { ...prev };
      updated.features[featureName] = !updated.features[featureName];
      validate(updated);
      setIsDirty(true);
      return updated;
    });
  }, [validate]);

  const resetBuilder = useCallback(() => {
    const blank = createBlankManifest('My App');
    setManifest(blank);
    setValidationErrors(validateManifest(blank));
    setIsDirty(false);
  }, []);

  const loadManifest = useCallback((m: ProjectManifest) => {
    setManifest(m);
    validate(m);
    setIsDirty(false);
  }, [validate]);

  const value: BuilderContextType = {
    manifest,
    validationErrors,
    isValid: validationErrors.length === 0,
    isDirty,
    updateAppName,
    updateAppDescription,
    selectPreset,
    selectTheme,
    selectStarterMode,
    selectAppType,
    toggleScreen,
    toggleBlock,
    toggleFeature,
    resetBuilder,
    loadManifest
  };

  return (
    <BuilderContext.Provider value={value}>
      {children}
    </BuilderContext.Provider>
  );
}

export function useBuilder(): BuilderContextType {
  const context = useContext(BuilderContext);
  if (!context) {
    throw new Error('useBuilder must be used within BuilderProvider');
  }
  return context;
}
