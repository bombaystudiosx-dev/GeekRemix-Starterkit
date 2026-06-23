export interface ScreenPreset {
  id: string;
  name: string;
  route: string;
  description: string;
  recommendedBlocks: string[];
  compatibleAppTypes: string[];
  category: 'general' | 'commerce' | 'content' | 'dashboard' | 'form' | 'nav' | 'system';
}

export const SCREEN_PRESETS: Record<string, ScreenPreset> = {
  home: {
    id: 'home',
    name: 'Home',
    route: '/',
    description: 'Main landing / home screen',
    recommendedBlocks: ['hero', 'featureList', 'cta'],
    compatibleAppTypes: ['mobile', 'web', 'builder', 'catalog', 'creator-tool'],
    category: 'general'
  },
  services: {
    id: 'services',
    name: 'Services',
    route: '/services',
    description: 'Services list page',
    recommendedBlocks: ['serviceList', 'featureList', 'contactForm'],
    compatibleAppTypes: ['mobile', 'web', 'portal', 'local-business'],
    category: 'commerce'
  },
  booking: {
    id: 'booking',
    name: 'Booking',
    route: '/booking',
    description: 'Booking / scheduling form',
    recommendedBlocks: ['bookingForm', 'stats', 'testimonial'],
    compatibleAppTypes: ['mobile', 'web', 'local-business', 'creator-tool'],
    category: 'form'
  },
  gallery: {
    id: 'gallery',
    name: 'Gallery',
    route: '/gallery',
    description: 'Image gallery / showcase',
    recommendedBlocks: ['galleryGrid', 'heroVisual'],
    compatibleAppTypes: ['mobile', 'web', 'portfolio', 'creator-tool'],
    category: 'content'
  },
  contact: {
    id: 'contact',
    name: 'Contact',
    route: '/contact',
    description: 'Contact form page',
    recommendedBlocks: ['contactForm', 'featureList', 'logoCloud'],
    compatibleAppTypes: ['mobile', 'web', 'portal'],
    category: 'form'
  },
  products: {
    id: 'products',
    name: 'Products',
    route: '/products',
    description: 'Products list / grid',
    recommendedBlocks: ['productGrid', 'filterBar'],
    compatibleAppTypes: ['mobile', 'web', 'catalog'],
    category: 'commerce'
  },
  'product-detail': {
    id: 'product-detail',
    name: 'Product Detail',
    route: '/product/:id',
    description: 'Single product detail page',
    recommendedBlocks: ['heroVisual', 'productCard', 'featureList', 'cta'],
    compatibleAppTypes: ['mobile', 'web', 'catalog'],
    category: 'commerce'
  },
  dashboard: {
    id: 'dashboard',
    name: 'Dashboard',
    route: '/dashboard',
    description: 'Main dashboard / analytics',
    recommendedBlocks: ['dashboardStats', 'timeline', 'reportCard'],
    compatibleAppTypes: ['mobile', 'web', 'dashboard', 'portal', 'internal'],
    category: 'dashboard'
  },
  'daily-log': {
    id: 'daily-log',
    name: 'Daily Log',
    route: '/daily-log',
    description: 'Daily tracking / logging page',
    recommendedBlocks: ['progressCard', 'stats', 'timeline'],
    compatibleAppTypes: ['mobile', 'web', 'internal'],
    category: 'dashboard'
  },
  goals: {
    id: 'goals',
    name: 'Goals',
    route: '/goals',
    description: 'Goals / targets page',
    recommendedBlocks: ['progressCard', 'taskList', 'timeline'],
    compatibleAppTypes: ['mobile', 'web', 'internal'],
    category: 'dashboard'
  },
  lessons: {
    id: 'lessons',
    name: 'Lessons',
    route: '/lessons',
    description: 'Lessons / course content',
    recommendedBlocks: ['lessonList', 'progressCard', 'cta'],
    compatibleAppTypes: ['mobile', 'web', 'portal'],
    category: 'content'
  },
  profile: {
    id: 'profile',
    name: 'Profile',
    route: '/profile',
    description: 'User profile page',
    recommendedBlocks: ['profileCard', 'featureList', 'contactForm'],
    compatibleAppTypes: ['mobile', 'web', 'portal', 'creator-tool'],
    category: 'nav'
  },
  about: {
    id: 'about',
    name: 'About',
    route: '/about',
    description: 'About page',
    recommendedBlocks: ['hero', 'featureList', 'teamGrid', 'cta'],
    compatibleAppTypes: ['mobile', 'web', 'portal', 'portfolio'],
    category: 'content'
  },
  'lead-form': {
    id: 'lead-form',
    name: 'Lead Form',
    route: '/lead-form',
    description: 'Lead capture form',
    recommendedBlocks: ['leadForm', 'featureList', 'testimonial'],
    compatibleAppTypes: ['web', 'mobile'],
    category: 'form'
  },
  'thank-you': {
    id: 'thank-you',
    name: 'Thank You',
    route: '/thank-you',
    description: 'Post-form thank you page',
    recommendedBlocks: ['hero', 'cta', 'logoCloud'],
    compatibleAppTypes: ['web', 'mobile'],
    category: 'general'
  },
  settings: {
    id: 'settings',
    name: 'Settings',
    route: '/settings',
    description: 'Settings / preferences page',
    recommendedBlocks: ['featureList'],
    compatibleAppTypes: ['mobile', 'web', 'dashboard', 'portal', 'internal'],
    category: 'nav'
  },
  'messages-placeholder': {
    id: 'messages-placeholder',
    name: 'Messages',
    route: '/messages',
    description: 'Messages / messaging placeholder',
    recommendedBlocks: ['lockedLayer', 'comingSoonLayer'],
    compatibleAppTypes: ['mobile', 'portal'],
    category: 'system'
  },
  'status-page': {
    id: 'status-page',
    name: 'Status',
    route: '/status',
    description: 'Status page',
    recommendedBlocks: ['statusPanel', 'timeline'],
    compatibleAppTypes: ['web', 'dashboard'],
    category: 'dashboard'
  },
  'blueprint-page': {
    id: 'blueprint-page',
    name: 'Blueprint',
    route: '/blueprint',
    description: 'Manifest blueprint viewer',
    recommendedBlocks: [],
    compatibleAppTypes: ['builder'],
    category: 'system'
  },
  'preview-page': {
    id: 'preview-page',
    name: 'Preview',
    route: '/preview',
    description: 'Live preview viewport',
    recommendedBlocks: [],
    compatibleAppTypes: ['builder'],
    category: 'system'
  },
  'landing-page': {
    id: 'landing-page',
    name: 'Landing',
    route: '/landing',
    description: 'Marketing landing page',
    recommendedBlocks: ['hero', 'featureList', 'testimonial', 'cta'],
    compatibleAppTypes: ['web'],
    category: 'general'
  },
  pricing: {
    id: 'pricing',
    name: 'Pricing',
    route: '/pricing',
    description: 'Pricing page',
    recommendedBlocks: ['pricingCards', 'featureList', 'faqList'],
    compatibleAppTypes: ['web', 'portal'],
    category: 'commerce'
  },
  faq: {
    id: 'faq',
    name: 'FAQ',
    route: '/faq',
    description: 'Frequently asked questions',
    recommendedBlocks: ['faqList', 'contactForm'],
    compatibleAppTypes: ['web', 'mobile'],
    category: 'content'
  },
  testimonials: {
    id: 'testimonials',
    name: 'Testimonials',
    route: '/testimonials',
    description: 'Customer testimonials',
    recommendedBlocks: ['testimonial', 'logoCloud'],
    compatibleAppTypes: ['web', 'portal'],
    category: 'content'
  },
  team: {
    id: 'team',
    name: 'Team',
    route: '/team',
    description: 'Team members page',
    recommendedBlocks: ['teamGrid', 'profileCard'],
    compatibleAppTypes: ['web', 'portal'],
    category: 'content'
  },
  resources: {
    id: 'resources',
    name: 'Resources',
    route: '/resources',
    description: 'Resources / documentation',
    recommendedBlocks: ['resourceList', 'featureList'],
    compatibleAppTypes: ['web', 'portal'],
    category: 'content'
  },
  tasks: {
    id: 'tasks',
    name: 'Tasks',
    route: '/tasks',
    description: 'Tasks / todos list',
    recommendedBlocks: ['taskList', 'stats'],
    compatibleAppTypes: ['mobile', 'web', 'internal', 'dashboard'],
    category: 'dashboard'
  },
  projects: {
    id: 'projects',
    name: 'Projects',
    route: '/projects',
    description: 'Projects list',
    recommendedBlocks: ['projectCard', 'taskList'],
    compatibleAppTypes: ['mobile', 'web', 'portal', 'internal'],
    category: 'dashboard'
  },
  clients: {
    id: 'clients',
    name: 'Clients',
    route: '/clients',
    description: 'Clients list',
    recommendedBlocks: ['clientCard', 'contactForm'],
    compatibleAppTypes: ['web', 'portal', 'internal'],
    category: 'dashboard'
  },
  reports: {
    id: 'reports',
    name: 'Reports',
    route: '/reports',
    description: 'Reports / analytics',
    recommendedBlocks: ['reportCard', 'dashboardStats', 'timeline'],
    compatibleAppTypes: ['web', 'dashboard', 'internal'],
    category: 'dashboard'
  },
  'analytics-placeholder': {
    id: 'analytics-placeholder',
    name: 'Analytics',
    route: '/analytics',
    description: 'Analytics placeholder',
    recommendedBlocks: ['analyticsPlaceholder', 'dashboardStats'],
    compatibleAppTypes: ['web', 'dashboard', 'portal'],
    category: 'system'
  },
  workflow: {
    id: 'workflow',
    name: 'Workflow',
    route: '/workflow',
    description: 'Workflow / automation editor',
    recommendedBlocks: ['workflowSteps', 'statusPanel'],
    compatibleAppTypes: ['web', 'internal'],
    category: 'dashboard'
  },
  'automation-placeholder': {
    id: 'automation-placeholder',
    name: 'Automation',
    route: '/automation',
    description: 'Automation placeholder',
    recommendedBlocks: ['automationPlaceholder', 'workflowSteps'],
    compatibleAppTypes: ['web', 'internal'],
    category: 'system'
  },
  menu: {
    id: 'menu',
    name: 'Menu',
    route: '/menu',
    description: 'Food / restaurant menu',
    recommendedBlocks: ['menuList', 'contactForm'],
    compatibleAppTypes: ['web', 'mobile'],
    category: 'commerce'
  },
  listings: {
    id: 'listings',
    name: 'Listings',
    route: '/listings',
    description: 'Property / listings grid',
    recommendedBlocks: ['listingGrid', 'contactForm'],
    compatibleAppTypes: ['web', 'mobile'],
    category: 'commerce'
  },
  'case-studies': {
    id: 'case-studies',
    name: 'Case Studies',
    route: '/case-studies',
    description: 'Case studies / work samples',
    recommendedBlocks: ['caseStudyCard', 'testimonial'],
    compatibleAppTypes: ['web', 'portfolio', 'portal'],
    category: 'content'
  }
};

export function getScreenPreset(id: string): ScreenPreset | undefined {
  return SCREEN_PRESETS[id];
}

export function getScreensByAppType(appType: string): ScreenPreset[] {
  return Object.values(SCREEN_PRESETS).filter(screen =>
    screen.compatibleAppTypes.includes(appType)
  );
}
