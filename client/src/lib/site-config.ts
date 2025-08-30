export const BRAND = {
  name: 'SAFE',
  tagline: 'Protecting Children, Building Safer Communities',
  logo: '/brand/logo.svg',
  wordmark: '/brand/wordmark.svg',
  favicon: '/brand/favicon.svg',
  og: '/brand/og.png'
} as const;

export const SITE_CONFIG = {
  name: 'SAFE',
  title: 'SAFE - Protecting Children, Building Safer Communities',
  description: 'SAFE is Australia\'s leading child protection organisation, providing evidence-based education, resources, and support to keep children safe from harm.',
  url: 'https://safe.org.au',
  
  nav: [
    { href: '/about', label: 'About' },
    { href: '/programs', label: 'Programs' },
    { href: '/resources', label: 'Resources' },
    { href: '/training', label: 'Training' },
  ],
  
  contact: {
    email: 'info@safe.org.au',
    phone: '1800 123 456',
    address: {
      street: '123 Collins Street',
      city: 'Melbourne',
      state: 'VIC',
      postcode: '3000',
      country: 'Australia'
    }
  },
  
  emergency: {
    services: '000',
    childProtection: '13 29 78',
    kidsHelpline: '1800 55 1800'
  },
  
  social: {
    twitter: 'https://twitter.com/SAFEAustralia',
    facebook: 'https://facebook.com/SAFEAustralia',
    linkedin: 'https://linkedin.com/company/safe-australia'
  },
  
  legal: {
    abn: '12 345 678 901',
    registeredCharity: true
  }
} as const;
