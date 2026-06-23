export interface Block {
  id: string;
  name: string;
  description: string;
  category: 'hero' | 'content' | 'form' | 'gallery' | 'dashboard' | 'social' | 'commerce' | 'util' | 'future';
  compatibleAppTypes: string[];
  previewLabel: string;
  status: 'stable' | 'beta' | 'future';
  removable: boolean;
  requiresBackend: boolean;
  icon?: string;
}

export const BLOCK_REGISTRY: Record<string, Block> = {
  hero: {
    id: 'hero',
    name: 'Hero',
    description: 'Hero section with title, subtitle, CTA',
    category: 'hero',
    compatibleAppTypes: ['mobile', 'web', 'portal', 'builder', 'catalog'],
    previewLabel: 'Hero Section',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  cta: {
    id: 'cta',
    name: 'Call-to-Action',
    description: 'CTA button with optional text',
    category: 'hero',
    compatibleAppTypes: ['mobile', 'web', 'portal', 'builder'],
    previewLabel: 'CTA Button',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  stats: {
    id: 'stats',
    name: 'Stats Cards',
    description: 'Key metrics displayed as cards',
    category: 'dashboard',
    compatibleAppTypes: ['web', 'dashboard', 'portal', 'builder'],
    previewLabel: 'Stats Grid',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'feature-list': {
    id: 'feature-list',
    name: 'Feature List',
    description: 'List of features or benefits',
    category: 'content',
    compatibleAppTypes: ['mobile', 'web', 'portal', 'builder'],
    previewLabel: 'Feature List',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'service-list': {
    id: 'service-list',
    name: 'Service List',
    description: 'List of services with descriptions',
    category: 'content',
    compatibleAppTypes: ['mobile', 'web', 'portal', 'local-business'],
    previewLabel: 'Services',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'booking-form': {
    id: 'booking-form',
    name: 'Booking Form',
    description: 'Booking / scheduling form (preview only)',
    category: 'form',
    compatibleAppTypes: ['mobile', 'web', 'portal', 'local-business'],
    previewLabel: 'Booking Form (Preview)',
    status: 'beta',
    removable: true,
    requiresBackend: true
  },
  'contact-form': {
    id: 'contact-form',
    name: 'Contact Form',
    description: 'Contact form (preview only)',
    category: 'form',
    compatibleAppTypes: ['mobile', 'web', 'portal'],
    previewLabel: 'Contact Form (Preview)',
    status: 'beta',
    removable: true,
    requiresBackend: true
  },
  'gallery-grid': {
    id: 'gallery-grid',
    name: 'Gallery Grid',
    description: 'Image gallery / grid layout',
    category: 'gallery',
    compatibleAppTypes: ['mobile', 'web', 'portfolio', 'creator-tool'],
    previewLabel: 'Gallery Grid',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'product-grid': {
    id: 'product-grid',
    name: 'Product Grid',
    description: 'Product grid / catalog',
    category: 'commerce',
    compatibleAppTypes: ['mobile', 'web', 'catalog'],
    previewLabel: 'Products',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'product-card': {
    id: 'product-card',
    name: 'Product Card',
    description: 'Single product card',
    category: 'commerce',
    compatibleAppTypes: ['mobile', 'web', 'catalog'],
    previewLabel: 'Product Card',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'progress-card': {
    id: 'progress-card',
    name: 'Progress Card',
    description: 'Progress / achievement card',
    category: 'dashboard',
    compatibleAppTypes: ['mobile', 'web', 'internal'],
    previewLabel: 'Progress Card',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'lesson-list': {
    id: 'lesson-list',
    name: 'Lesson List',
    description: 'Course lessons / content list',
    category: 'content',
    compatibleAppTypes: ['web', 'portal'],
    previewLabel: 'Lessons',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'profile-card': {
    id: 'profile-card',
    name: 'Profile Card',
    description: 'User profile card',
    category: 'social',
    compatibleAppTypes: ['mobile', 'web', 'portal', 'creator-tool'],
    previewLabel: 'Profile Card',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  testimonial: {
    id: 'testimonial',
    name: 'Testimonial',
    description: 'Customer testimonial',
    category: 'social',
    compatibleAppTypes: ['web', 'portal', 'portfolio'],
    previewLabel: 'Testimonial',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'alert-banner': {
    id: 'alert-banner',
    name: 'Alert Banner',
    description: 'Alert / notification banner',
    category: 'util',
    compatibleAppTypes: ['mobile', 'web', 'portal'],
    previewLabel: 'Alert Banner',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'pricing-cards': {
    id: 'pricing-cards',
    name: 'Pricing Cards',
    description: 'Pricing plans display',
    category: 'commerce',
    compatibleAppTypes: ['web', 'portal'],
    previewLabel: 'Pricing Plans',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'dashboard-stats': {
    id: 'dashboard-stats',
    name: 'Dashboard Stats',
    description: 'Dashboard statistics display',
    category: 'dashboard',
    compatibleAppTypes: ['web', 'dashboard', 'portal', 'internal'],
    previewLabel: 'Stats Dashboard',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  timeline: {
    id: 'timeline',
    name: 'Timeline',
    description: 'Event timeline',
    category: 'content',
    compatibleAppTypes: ['web', 'dashboard', 'portfolio'],
    previewLabel: 'Timeline',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'workflow-steps': {
    id: 'workflow-steps',
    name: 'Workflow Steps',
    description: 'Workflow / process steps',
    category: 'dashboard',
    compatibleAppTypes: ['web', 'internal'],
    previewLabel: 'Workflow',
    status: 'beta',
    removable: true,
    requiresBackend: false
  },
  'locked-layer': {
    id: 'locked-layer',
    name: 'Locked Layer',
    description: 'Locked / requires auth layer',
    category: 'future',
    compatibleAppTypes: ['mobile', 'web', 'portal', 'internal'],
    previewLabel: 'Locked (Auth Required)',
    status: 'future',
    removable: true,
    requiresBackend: true
  },
  'coming-soon-layer': {
    id: 'coming-soon-layer',
    name: 'Coming Soon',
    description: 'Coming soon placeholder',
    category: 'future',
    compatibleAppTypes: ['mobile', 'web', 'portal'],
    previewLabel: 'Coming Soon',
    status: 'future',
    removable: true,
    requiresBackend: false
  },
  'faq-list': {
    id: 'faq-list',
    name: 'FAQ List',
    description: 'Frequently asked questions',
    category: 'content',
    compatibleAppTypes: ['web', 'portal'],
    previewLabel: 'FAQ',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'team-grid': {
    id: 'team-grid',
    name: 'Team Grid',
    description: 'Team members grid',
    category: 'social',
    compatibleAppTypes: ['web', 'portal'],
    previewLabel: 'Team',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'logo-cloud': {
    id: 'logo-cloud',
    name: 'Logo Cloud',
    description: 'Partner / brand logos',
    category: 'content',
    compatibleAppTypes: ['web', 'portal'],
    previewLabel: 'Logos',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'resource-list': {
    id: 'resource-list',
    name: 'Resource List',
    description: 'Resources / documentation links',
    category: 'content',
    compatibleAppTypes: ['web', 'portal'],
    previewLabel: 'Resources',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'task-list': {
    id: 'task-list',
    name: 'Task List',
    description: 'Tasks / todos list',
    category: 'dashboard',
    compatibleAppTypes: ['mobile', 'web', 'internal'],
    previewLabel: 'Tasks',
    status: 'stable',
    removable: true,
    requiresBackend: true
  },
  'project-card': {
    id: 'project-card',
    name: 'Project Card',
    description: 'Project / case study card',
    category: 'content',
    compatibleAppTypes: ['web', 'portal', 'internal'],
    previewLabel: 'Project',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'client-card': {
    id: 'client-card',
    name: 'Client Card',
    description: 'Client card in list',
    category: 'dashboard',
    compatibleAppTypes: ['web', 'portal', 'internal'],
    previewLabel: 'Client',
    status: 'stable',
    removable: true,
    requiresBackend: true
  },
  'report-card': {
    id: 'report-card',
    name: 'Report Card',
    description: 'Report / data card',
    category: 'dashboard',
    compatibleAppTypes: ['web', 'dashboard', 'internal'],
    previewLabel: 'Report',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'analytics-placeholder': {
    id: 'analytics-placeholder',
    name: 'Analytics Placeholder',
    description: 'Analytics chart placeholder (future)',
    category: 'future',
    compatibleAppTypes: ['web', 'dashboard', 'portal'],
    previewLabel: 'Analytics (Future)',
    status: 'future',
    removable: true,
    requiresBackend: true
  },
  'menu-list': {
    id: 'menu-list',
    name: 'Menu List',
    description: 'Food / restaurant menu items',
    category: 'commerce',
    compatibleAppTypes: ['web', 'mobile'],
    previewLabel: 'Menu',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'listing-grid': {
    id: 'listing-grid',
    name: 'Listing Grid',
    description: 'Property / listings grid',
    category: 'commerce',
    compatibleAppTypes: ['web', 'mobile'],
    previewLabel: 'Listings',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'case-study-card': {
    id: 'case-study-card',
    name: 'Case Study Card',
    description: 'Case study / work sample card',
    category: 'content',
    compatibleAppTypes: ['web', 'portfolio', 'portal'],
    previewLabel: 'Case Study',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'waitlist-form': {
    id: 'waitlist-form',
    name: 'Waitlist Form',
    description: 'Waitlist signup form (preview)',
    category: 'form',
    compatibleAppTypes: ['web'],
    previewLabel: 'Waitlist Form (Preview)',
    status: 'beta',
    removable: true,
    requiresBackend: true
  },
  'status-panel': {
    id: 'status-panel',
    name: 'Status Panel',
    description: 'Status / state display panel',
    category: 'dashboard',
    compatibleAppTypes: ['web', 'dashboard', 'internal'],
    previewLabel: 'Status',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'module-card': {
    id: 'module-card',
    name: 'Module Card',
    description: 'Module / feature card',
    category: 'util',
    compatibleAppTypes: ['web', 'portal', 'builder'],
    previewLabel: 'Module',
    status: 'stable',
    removable: true,
    requiresBackend: false
  },
  'automation-placeholder': {
    id: 'automation-placeholder',
    name: 'Automation Placeholder',
    description: 'Automation feature placeholder',
    category: 'future',
    compatibleAppTypes: ['web', 'internal'],
    previewLabel: 'Automation (Future)',
    status: 'future',
    removable: true,
    requiresBackend: true
  }
};

export function getBlock(id: string): Block | undefined {
  return BLOCK_REGISTRY[id];
}

export function getBlocksByAppType(appType: string): Block[] {
  return Object.values(BLOCK_REGISTRY).filter(block =>
    block.compatibleAppTypes.includes(appType)
  );
}

export function getBlocksByCategory(category: Block['category']): Block[] {
  return Object.values(BLOCK_REGISTRY).filter(block => block.category === category);
}

export function filterBlocksByBackend(blocks: Block[], includeBackend: boolean): Block[] {
  if (includeBackend) return blocks;
  return blocks.filter(block => !block.requiresBackend);
}
