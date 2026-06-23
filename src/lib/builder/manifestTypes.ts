export type AppType =
  | 'mobile'
  | 'web'
  | 'builder'
  | 'dashboard'
  | 'portal'
  | 'creator-tool'
  | 'booking'
  | 'catalog'
  | 'internal';

export type StarterMode =
  | 'mobile-app'
  | 'builder-mode'
  | 'workstation-mode'
  | 'client-portal'
  | 'creator-tool'
  | 'saas-dashboard'
  | 'catalog-mode'
  | 'lead-capture'
  | 'portfolio'
  | 'ai-workflow'
  | 'local-business'
  | 'internal-tool';

export interface FeatureFlags {
  forms: boolean;
  gallery: boolean;
  payments: boolean;
  auth: boolean;
  database: boolean;
  ai: boolean;
  analytics: boolean;
  notifications: boolean;
  fileUpload: boolean;
  messaging: boolean;
  exportGenerator: boolean;
}

export interface Screen {
  id: string;
  name: string;
  route: string;
  blocks: string[];
  title?: string;
}

export interface BlockReference {
  id: string;
  type: string;
  props?: Record<string, unknown>;
}

export interface Navigation {
  style: 'tab-bar' | 'drawer' | 'stack' | 'none';
  showHeader: boolean;
  showTabBar: boolean;
  screens: string[];
}

export interface ProjectMetadata {
  createdAt: string;
  updatedAt: string;
  version: string;
  builder: string;
}

export interface ProjectManifest {
  appName: string;
  appType: AppType;
  starterMode: StarterMode;
  description: string;
  theme: string;
  navigation: Navigation;
  screens: Screen[];
  features: FeatureFlags;
  modules: string[];
  metadata: ProjectMetadata;
  exportReady: boolean;
}
