export interface AppTypePreset {
  id: string;
  name: string;
  description: string;
  recommendedScreens: string[];
  recommendedBlocks: string[];
  defaultTheme: string;
  featureFlags: Record<string, boolean>;
  starterMode: string;
  status: 'stable' | 'beta' | 'future';
  goodFor: string[];
  canRemove: boolean;
}

export const APP_TYPE_PRESETS: Record<string, AppTypePreset> = {
  'creator-booking': {
    id: 'creator-booking',
    name: 'Creator Booking',
    description: 'Schedule management and booking for creators',
    recommendedScreens: ['home', 'services', 'booking', 'profile', 'contact'],
    recommendedBlocks: ['hero', 'serviceList', 'bookingForm', 'profileCard', 'testimonial'],
    defaultTheme: 'creator-pink',
    featureFlags: { forms: true, gallery: true, payments: false, auth: false, database: false },
    starterMode: 'creator-tool',
    status: 'stable',
    goodFor: ['creators', 'freelancers', 'coaches', 'consultants'],
    canRemove: true
  },
  'product-catalog': {
    id: 'product-catalog',
    name: 'Product Catalog',
    description: 'Ecommerce product showcase and catalog',
    recommendedScreens: ['home', 'products', 'product-detail', 'contact'],
    recommendedBlocks: ['hero', 'productGrid', 'productCard', 'contactForm', 'testimonial'],
    defaultTheme: 'clean-saas',
    featureFlags: { forms: true, gallery: true, payments: false, auth: false, database: false },
    starterMode: 'catalog-mode',
    status: 'stable',
    goodFor: ['retail', 'dropshipping', 'digital products', 'marketplaces'],
    canRemove: true
  },
  'fitness-tracker': {
    id: 'fitness-tracker',
    name: 'Fitness Tracker',
    description: 'Workout logging and fitness tracking app',
    recommendedScreens: ['dashboard', 'daily-log', 'goals', 'profile', 'settings'],
    recommendedBlocks: ['dashboardStats', 'progressCard', 'stats', 'timeline'],
    defaultTheme: 'forest-calm',
    featureFlags: { forms: true, gallery: false, payments: false, auth: false, database: false },
    starterMode: 'mobile-app',
    status: 'stable',
    goodFor: ['fitness', 'health', 'wellness', 'personal training'],
    canRemove: true
  },
  'lead-capture': {
    id: 'lead-capture',
    name: 'Lead Capture',
    description: 'Landing page with lead capture form',
    recommendedScreens: ['landing-page', 'lead-form', 'thank-you'],
    recommendedBlocks: ['hero', 'featureList', 'contactForm', 'cta', 'testimonial'],
    defaultTheme: 'geekremi-dark',
    featureFlags: { forms: true, gallery: false, payments: false, auth: false, database: false },
    starterMode: 'lead-capture',
    status: 'stable',
    goodFor: ['marketing', 'lead generation', 'sign-ups', 'waitlists'],
    canRemove: true
  },
  'portfolio': {
    id: 'portfolio',
    name: 'Portfolio',
    description: 'Portfolio and work showcase',
    recommendedScreens: ['home', 'gallery', 'case-studies', 'about', 'contact'],
    recommendedBlocks: ['hero', 'galleryGrid', 'caseStudyCard', 'contactForm', 'profileCard'],
    defaultTheme: 'portfolio',
    featureFlags: { forms: true, gallery: true, payments: false, auth: false, database: false },
    starterMode: 'portfolio',
    status: 'stable',
    goodFor: ['designers', 'developers', 'photographers', 'creatives'],
    canRemove: true
  },
  'course-app': {
    id: 'course-app',
    name: 'Course App',
    description: 'Educational content and course delivery',
    recommendedScreens: ['home', 'lessons', 'goals', 'profile', 'resources'],
    recommendedBlocks: ['hero', 'lessonList', 'progressCard', 'featureList'],
    defaultTheme: 'founder-blue',
    featureFlags: { forms: true, gallery: false, payments: false, auth: false, database: false },
    starterMode: 'mobile-app',
    status: 'stable',
    goodFor: ['education', 'training', 'courses', 'e-learning'],
    canRemove: true
  },
  'client-portal': {
    id: 'client-portal',
    name: 'Client Portal',
    description: 'Client-facing dashboard and management',
    recommendedScreens: ['dashboard', 'projects', 'tasks', 'messages', 'contact'],
    recommendedBlocks: ['dashboardStats', 'projectCard', 'taskList', 'statusPanel'],
    defaultTheme: 'clean-saas',
    featureFlags: { forms: true, gallery: true, payments: false, auth: false, database: false },
    starterMode: 'client-portal',
    status: 'stable',
    goodFor: ['agencies', 'consultants', 'SaaS', 'B2B services'],
    canRemove: true
  },
  'saas-dashboard': {
    id: 'saas-dashboard',
    name: 'SaaS Dashboard',
    description: 'SaaS analytics and metrics dashboard',
    recommendedScreens: ['dashboard', 'reports', 'settings', 'team'],
    recommendedBlocks: ['dashboardStats', 'reportCard', 'timeline', 'stats'],
    defaultTheme: 'founder-blue',
    featureFlags: { forms: true, gallery: false, payments: false, auth: false, analytics: false },
    starterMode: 'saas-dashboard',
    status: 'stable',
    goodFor: ['SaaS', 'analytics', 'monitoring', 'reporting'],
    canRemove: true
  },
  'ai-workflow-tool': {
    id: 'ai-workflow-tool',
    name: 'AI Workflow Tool',
    description: 'AI-powered workflow and automation frontend',
    recommendedScreens: ['home', 'workflow', 'automation', 'dashboard'],
    recommendedBlocks: ['hero', 'workflowSteps', 'automationPlaceholder', 'statusPanel'],
    defaultTheme: 'midnight-purple',
    featureFlags: { forms: true, gallery: false, payments: false, auth: false, ai: false },
    starterMode: 'ai-workflow',
    status: 'beta',
    goodFor: ['AI tools', 'automation', 'workflow engines', 'integrations'],
    canRemove: true
  },
  'local-service-business': {
    id: 'local-service-business',
    name: 'Local Service Business',
    description: 'Website for local service businesses',
    recommendedScreens: ['home', 'services', 'booking', 'testimonials', 'contact'],
    recommendedBlocks: ['hero', 'serviceList', 'bookingForm', 'testimonial', 'contactForm'],
    defaultTheme: 'clean-saas',
    featureFlags: { forms: true, gallery: true, payments: false, auth: false, database: false },
    starterMode: 'local-business',
    status: 'stable',
    goodFor: ['plumbing', 'electrician', 'cleaning', 'repair services'],
    canRemove: true
  },
  'event-landing-page': {
    id: 'event-landing-page',
    name: 'Event Landing Page',
    description: 'Event registration and ticketing page',
    recommendedScreens: ['landing-page', 'pricing', 'testimonials', 'contact'],
    recommendedBlocks: ['hero', 'pricingCards', 'featureList', 'contactForm'],
    defaultTheme: 'creator-pink',
    featureFlags: { forms: true, gallery: true, payments: false, auth: false, database: false },
    starterMode: 'lead-capture',
    status: 'stable',
    goodFor: ['events', 'conferences', 'webinars', 'workshops'],
    canRemove: true
  },
  'restaurant-menu-site': {
    id: 'restaurant-menu-site',
    name: 'Restaurant / Menu Site',
    description: 'Food business with menu and ordering',
    recommendedScreens: ['home', 'menu', 'about', 'contact'],
    recommendedBlocks: ['hero', 'menuList', 'featureList', 'contactForm', 'testimonial'],
    defaultTheme: 'luxury-gold',
    featureFlags: { forms: true, gallery: true, payments: false, auth: false, database: false },
    starterMode: 'catalog-mode',
    status: 'stable',
    goodFor: ['restaurants', 'cafes', 'food delivery', 'catering'],
    canRemove: true
  },
  'real-estate-listing': {
    id: 'real-estate-listing',
    name: 'Real Estate Listing',
    description: 'Property listings and real estate showcase',
    recommendedScreens: ['home', 'listings', 'contact', 'about'],
    recommendedBlocks: ['hero', 'listingGrid', 'contactForm', 'featureList'],
    defaultTheme: 'clean-saas',
    featureFlags: { forms: true, gallery: true, payments: false, auth: false, database: false },
    starterMode: 'catalog-mode',
    status: 'stable',
    goodFor: ['real estate', 'property management', 'rentals'],
    canRemove: true
  },
  'personal-brand-hub': {
    id: 'personal-brand-hub',
    name: 'Personal Brand Hub',
    description: 'Personal brand and content hub',
    recommendedScreens: ['home', 'gallery', 'about', 'contact', 'resources'],
    recommendedBlocks: ['hero', 'galleryGrid', 'profileCard', 'contactForm', 'logoCloud'],
    defaultTheme: 'creator-pink',
    featureFlags: { forms: true, gallery: true, payments: false, auth: false, database: false },
    starterMode: 'portfolio',
    status: 'stable',
    goodFor: ['influencers', 'content creators', 'artists', 'thought leaders'],
    canRemove: true
  },
  'agency-client-portal': {
    id: 'agency-client-portal',
    name: 'Agency Client Portal',
    description: 'Full client management and collaboration portal',
    recommendedScreens: ['dashboard', 'projects', 'clients', 'tasks', 'reports'],
    recommendedBlocks: ['dashboardStats', 'projectCard', 'clientCard', 'taskList', 'reportCard'],
    defaultTheme: 'founder-blue',
    featureFlags: { forms: true, gallery: true, payments: false, auth: false, database: false },
    starterMode: 'client-portal',
    status: 'stable',
    goodFor: ['agencies', 'design studios', 'marketing firms', 'consultancies'],
    canRemove: true
  },
  'internal-ops-dashboard': {
    id: 'internal-ops-dashboard',
    name: 'Internal Ops Dashboard',
    description: 'Internal operations and team dashboard',
    recommendedScreens: ['dashboard', 'tasks', 'projects', 'team', 'reports'],
    recommendedBlocks: ['dashboardStats', 'taskList', 'projectCard', 'teamGrid', 'timeline'],
    defaultTheme: 'geekremi-dark',
    featureFlags: { forms: true, gallery: false, payments: false, auth: false, database: false },
    starterMode: 'workstation-mode',
    status: 'stable',
    goodFor: ['team management', 'operations', 'internal tools', 'project tracking'],
    canRemove: true
  },
  'simple-crm': {
    id: 'simple-crm',
    name: 'Simple CRM',
    description: 'Simple customer relationship management',
    recommendedScreens: ['dashboard', 'clients', 'tasks', 'contact'],
    recommendedBlocks: ['dashboardStats', 'clientCard', 'taskList', 'contactForm'],
    defaultTheme: 'founder-blue',
    featureFlags: { forms: true, gallery: false, payments: false, auth: false, database: false },
    starterMode: 'internal-tool',
    status: 'beta',
    goodFor: ['sales', 'CRM', 'customer management', 'leads'],
    canRemove: true
  },
  'gallery-showcase': {
    id: 'gallery-showcase',
    name: 'Gallery / Showcase',
    description: 'Image gallery and portfolio showcase',
    recommendedScreens: ['home', 'gallery', 'about', 'contact'],
    recommendedBlocks: ['hero', 'galleryGrid', 'profileCard', 'contactForm'],
    defaultTheme: 'portfolio',
    featureFlags: { forms: true, gallery: true, payments: false, auth: false, database: false },
    starterMode: 'portfolio',
    status: 'stable',
    goodFor: ['photographers', 'artists', 'galleries', 'studios'],
    canRemove: true
  },
  'waitlist-page': {
    id: 'waitlist-page',
    name: 'Waitlist Page',
    description: 'Waitlist or beta signup page',
    recommendedScreens: ['landing-page', 'contact'],
    recommendedBlocks: ['hero', 'featureList', 'waitlistForm', 'cta'],
    defaultTheme: 'geekremi-dark',
    featureFlags: { forms: true, gallery: false, payments: false, auth: false, database: false },
    starterMode: 'lead-capture',
    status: 'stable',
    goodFor: ['startups', 'beta launches', 'waitlists', 'early access'],
    canRemove: true
  },
  'service-menu': {
    id: 'service-menu',
    name: 'Service Menu',
    description: 'Services menu and pricing',
    recommendedScreens: ['home', 'services', 'pricing', 'contact'],
    recommendedBlocks: ['hero', 'serviceList', 'pricingCards', 'contactForm', 'featureList'],
    defaultTheme: 'luxury-gold',
    featureFlags: { forms: true, gallery: false, payments: false, auth: false, database: false },
    starterMode: 'local-business',
    status: 'stable',
    goodFor: ['salons', 'spas', 'service providers', 'professional services'],
    canRemove: true
  }
};

export function getAppTypePreset(id: string): AppTypePreset | undefined {
  return APP_TYPE_PRESETS[id];
}

export function getAllAppTypePresets(): AppTypePreset[] {
  return Object.values(APP_TYPE_PRESETS);
}
