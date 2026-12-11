/**
 * Single source of truth for company details used across the site.
 *
 * ⚠️  Items marked TODO are placeholders: replace them with the real values
 *     before going live (they are also listed in README.md).
 */
export const site = {
  name: 'Focus Forward Solutions',
  shortName: 'Focus Forward',
  tagline: 'Focused minds. Brighter futures.',
  description:
    'Focus Forward Solutions is a Pune-based EdTech company that builds industry–academia engagement programmes for management and engineering universities: industrial visits, global immersions, study tours, corporate-readiness training and expert sessions.',
  industry: 'EdTech',
  city: 'Pune',
  region: 'Maharashtra',
  country: 'India',

  // TODO: replace with the real contact details.
  email: 'connect@focusforwardsolutions.in',
  phoneDisplay: '+91 00000 00000',
  phoneHref: 'tel:+910000000000',
  /** WhatsApp number in international format, digits only (no +, spaces or dashes). */
  whatsapp: '910000000000',
  address: 'Pune, Maharashtra, India',
  hours: 'Mon – Sat, 10:00 AM – 7:00 PM IST',

  social: {
    linkedin: 'https://www.linkedin.com/in/focus-forward-solution-6489401a0/',
  },

  /** Optional JSON form backend. When empty, forms fall back to WhatsApp. */
  formEndpoint: (import.meta.env.PUBLIC_FORM_ENDPOINT as string | undefined) ?? '',
} as const;

export const whatsappLink = (message = `Hello ${site.name}, I would like to know more about your university programmes.`) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Contact', href: '/contact/' },
];
