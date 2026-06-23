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

export interface ModePreset {
  id: StarterMode;
  name: string;
  description: string;
  icon?: string;
  recommendedScreens: string[];
  recommendedBlocks: string[];
  defaultAppType: string;
  defaultTheme: string;
  defaultFeatures: Record<string, boolean>;
}

export const MODE_PRESETS: Record<StarterMode, ModePreset> = {
  'mobile-app': {
    id: 'mobile-app',
    name: 'Mobile App',
    description: 'Native mobile application',
    recommendedScreens: ['home', 'services', 'profile', 'settings'],
    recommendedBlocks: ['hero', 'serviceList', 'profileCard', 'cta'],
    defaultAppType: 'mobile',
    defaultTheme: 'geekremi-dark',
    defaultFeatures: { forms: true, gallery: true, notifications: false, fileUpload: false }
  },
  'builder-mode': {
    id: 'builder-mode',
    name: 'Builder Mode',
    description: 'App builder / no-code tool',
    recommendedScreens: ['home', 'blueprint', 'templates', 'settings'],
    recommendedBlocks: ['hero', 'dashboardStats', 'moduleCard'],
    defaultAppType: 'builder',
    defaultTheme: 'geekremi-dark',
    defaultFeatures: { forms: true, gallery: false, notifications: false }
  },
  'workstation-mode': {
    id: 'workstation-mode',
    name: 'Workstation',
    description: 'Desktop workstation / command center',
    recommendedScreens: ['dashboard', 'settings', 'workflow', 'projects'],
    recommendedBlocks: ['dashboardStats', 'projectCard', 'taskList', 'timeline'],
    defaultAppType: 'dashboard',
    defaultTheme: 'geekremi-dark',
    defaultFeatures: { forms: true, gallery: false, notifications: true }
  },
  'client-portal': {
    id: 'client-portal',
    name: 'Client Portal',
    description: 'Client-facing dashboard',
    recommendedScreens: ['home', 'dashboard', 'projects', 'contact'],
    recommendedBlocks: ['dashboardStats', 'projectCard', 'contactForm'],
    defaultAppType: 'portal',
    defaultTheme: 'clean-saas',
    defaultFeatures: { forms: true, gallery: true, auth: false }
  },
  'creator-tool': {
    id: 'creator-tool',
    name: 'Creator Tool',
    description: 'Tool for creators / artists',
    recommendedScreens: ['home', 'gallery', 'profile', 'contact'],
    recommendedBlocks: ['hero', 'galleryGrid', 'profileCard', 'contactForm'],
    defaultAppType: 'creator-tool',
    defaultTheme: 'creator-pink',
    defaultFeatures: { forms: true, gallery: true, fileUpload: false }
  },
  'saas-dashboard': {
    id: 'saas-dashboard',
    name: 'SaaS Dashboard',
    description: 'SaaS metrics dashboard',
    recommendedScreens: ['dashboard', 'analytics', 'settings', 'reports'],
    recommendedBlocks: ['dashboardStats', 'reportCard', 'analyticsPlaceholder'],
    defaultAppType: 'dashboard',
    defaultTheme: 'founder-blue',
    defaultFeatures: { forms: true, gallery: false, analytics: false }
  },
  'catalog-mode': {
    id: 'catalog-mode',
    name: 'Catalog',
    description: 'Product / content catalog',
    recommendedScreens: ['home', 'products', 'product-detail', 'contact'],
    recommendedBlocks: ['hero', 'productGrid', 'productCard', 'contactForm'],
    defaultAppType: 'catalog',
    defaultTheme: 'clean-saas',
    defaultFeatures: { forms: true, gallery: true, fileUpload: false }
  },
  'lead-capture': {
    id: 'lead-capture',
    name: 'Lead Capture',
    description: 'Landing page + lead form',
    recommendedScreens: ['landing-page', 'lead-form', 'thank-you'],
    recommendedBlocks: ['hero', 'featureList', 'leadForm', 'cta'],
    defaultAppType: 'web',
    defaultTheme: 'geekremi-dark',
    defaultFeatures: { forms: true, gallery: false, notifications: false }
  },
  'portfolio': {
    id: 'portfolio',
    name: 'Portfolio',
    description: 'Portfolio / showcase',
    recommendedScreens: ['home', 'gallery', 'case-studies', 'contact'],
    recommendedBlocks: ['hero', 'galleryGrid', 'caseStudyCard', 'contactForm'],
    defaultAppType: 'web',
    defaultTheme: 'portfolio',
    defaultFeatures: { forms: true, gallery: true, fileUpload: false }
  },
  'ai-workflow': {
    id: 'ai-workflow',
    name: 'AI Workflow',
    description: 'AI-powered workflow tool',
    recommendedScreens: ['home', 'workflow', 'automation', 'settings'],
    recommendedBlocks: ['hero', 'workflowSteps', 'automationPlaceholder', 'statusPanel'],
    defaultAppType: 'internal',
    defaultTheme: 'midnight-purple',
    defaultFeatures: { forms: true, gallery: false, ai: false, notifications: false }
  },
  'local-business': {
    id: 'local-business',
    name: 'Local Business',
    description: 'Local service business site',
    recommendedScreens: ['home', 'services', 'booking', 'contact'],
    recommendedBlocks: ['hero', 'serviceList', 'bookingForm', 'testimonial'],
    defaultAppType: 'web',
    defaultTheme: 'clean-saas',
    defaultFeatures: { forms: true, gallery: true, notifications: false }
  },
  'internal-tool': {
    id: 'internal-tool',
    name: 'Internal Tool',
    description: 'Internal operations tool',
    recommendedScreens: ['dashboard', 'tasks', 'projects', 'settings'],
    recommendedBlocks: ['dashboardStats', 'taskList', 'projectCard', 'timeline'],
    defaultAppType: 'internal',
    defaultTheme: 'geekremi-dark',
    defaultFeatures: { forms: true, gallery: false, notifications: true, database: false }
  }
};

export function getModePreset(id: StarterMode): ModePreset | undefined {
  return MODE_PRESETS[id];
}
