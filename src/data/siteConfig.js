/**
 * Central Studio Configuration for Vivek Photography.
 *
 * Replace empty strings or update details below before production launch.
 * Intentionally avoids fabricated phone numbers, email addresses, or social profiles.
 */
export const siteConfig = {
  brandName: 'Vivek Photography',
  brandShort: 'VIVEK PHOTOGRAPHY',
  location: 'Tamil Nadu, India',
  tagline: 'Wedding Photography & Films',
  copyrightYear: new Date().getFullYear(),

  /**
   * Configurable Contact Details.
   * Populate these fields with real studio credentials when deploying.
   * Leave empty ('') when unconfigured so the UI never displays fabricated numbers or links.
   */
  contact: {
    email: '', // e.g. 'studio@vivekphotography.in'
    phone: '', // e.g. '+91 98XXX XXXXX'
    whatsappNumber: '', // digits only with country code, e.g. '9198XXXXXXXX'
    whatsappPrefill:
      'Vanakkam Vivek Photography, we would love to enquire about wedding photography coverage.',
    instagramHandle: '', // e.g. '@vivekphotography'
    instagramUrl: '', // e.g. 'https://instagram.com/vivekphotography'
    studioAddress: 'Tamil Nadu, India (Available across Madurai, Chennai, Coimbatore & destination weddings)',
  },

  /**
   * Enquiry Form Backend Integration Point.
   * Connect your Formspree, Web3Forms, Basin, Resend, or custom serverless API endpoint here.
   * Example: formEndpoint: 'https://formspree.io/f/your-form-id'
   *
   * When left empty, the Contact page validates all fields client-side and clearly
   * informs visitors that direct endpoint submission is pending configuration rather
   * than faking a successful delivery message.
   */
  formIntegration: {
    endpoint: '',
    method: 'POST',
    providerNote:
      'Set siteConfig.formIntegration.endpoint in src/data/siteConfig.js to activate live email/CRM submission.',
  },

  navLinks: [
    { label: 'HOME', path: '/' },
    { label: 'WORK', path: '/work' },
    { label: 'SERVICES', path: '/services' },
    { label: 'ABOUT', path: '/about' },
    { label: 'CONTACT', path: '/contact' },
  ],
};

export function getWhatsAppUrl(customMessage) {
  const digits = (siteConfig.contact.whatsappNumber || '').replace(/\D/g, '');
  if (!digits) return '';
  const text = encodeURIComponent(customMessage || siteConfig.contact.whatsappPrefill);
  return `https://wa.me/${digits}?text=${text}`;
}
