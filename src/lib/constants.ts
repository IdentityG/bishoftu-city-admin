// Supported Languages
export const LOCALES = {
  EN: 'en',
  AM: 'am',
  OM: 'om',
} as const;

export type Locale = typeof LOCALES[keyof typeof LOCALES];

export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  am: 'አማርኛ',
  om: 'Afaan Oromoo',
};

// Navigation Links
export const NAV_LINKS = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/about' },
  { key: 'services', href: '/services' },
  { key: 'news', href: '/news-events' },
  { key: 'departments', href: '/departments' },
  { key: 'engagement', href: '/citizen-engagement' },
  { key: 'resources', href: '/resources' },
  { key: 'contact', href: '/contact' },
] as const;

// Social Media Links
export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/bishoftucity',
  twitter: 'https://twitter.com/bishoftucity',
  youtube: 'https://youtube.com/bishoftucity',
  instagram: 'https://instagram.com/bishoftucity',
  telegram: 'https://t.me/bishoftucity',
} as const;

// Contact Information
export const CONTACT_INFO = {
  phone: '+251-11-433-XXXX',
  email: 'info@bishoftu.gov.et',
  address: 'Bishoftu City Administration, Bishoftu, Ethiopia',
  workingHours: 'Monday - Friday: 8:30 AM - 5:30 PM',
} as const;

// API Endpoints (for future backend integration)
export const API_ENDPOINTS = {
  news: '/api/news',
  events: '/api/events',
  services: '/api/services',
  departments: '/api/departments',
  complaints: '/api/complaints',
  contact: '/api/contact',
} as const;

// Animation Durations
export const ANIMATION = {
  FAST: 0.2,
  NORMAL: 0.3,
  SLOW: 0.5,
  VERY_SLOW: 0.8,
} as const;

// Breakpoints (matching Tailwind)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;