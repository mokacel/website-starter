// ─────────────────────────────────────────────
// BRAND CONFIG — edit this file to rebrand the site
// ─────────────────────────────────────────────
// Pair with assets/css/theme.css for colors + fonts

export const brand = {
  name: 'Boilerplate website demo',
  tagline: 'Your website',
  description: 'A one or two sentence description of what this company does and who they serve.',
  url: 'https://example.com',

  contact: {
    email: 'hello@example.com',
    phone: '',
    location: 'City, Country'
  },

  social: {
    linkedin: '',
    twitter: '',
    instagram: '',
    github: ''
  },

  nav: [
    // { label: 'Work', to: '/work' },
    { label: 'Contact', to: '/#contact' },
    { label: 'Blog', to: '/blog' },
  ],

  cta: {
    label: 'Get in touch',
    to: '/#contact'
  }
}
