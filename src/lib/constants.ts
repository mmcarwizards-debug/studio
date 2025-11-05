export const SITE_NAME = 'MM Car Wizards';
export const SITE_DESCRIPTION = 'Experience Luxury Car & Bike Detailing in Vijayawada. Professional PPF, Ceramic Coating, and Premium Detailing services.';

export const CONTACT_INFO = {
  address: 'Besides Michelin Super Tyres, near Hyatt Place Hotel, Eluru Road, Vijayawada, 520004',
  phone: '7989088346',
  whatsapp: '917989088346',
  workingHours: '9:00 AM – 8:00 PM (All Days)',
  mapsLink: 'https://maps.app.goo.gl/xuoavUZY2tLfCBFHA',
};

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com',
  youtube: 'https://www.youtube.com',
  facebook: 'https://www.facebook.com',
};

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { 
    href: '/services', 
    label: 'Services',
    children: [
      { href: '/services/paint-protection-film', label: 'Paint Protection Film (PPF)' },
      { href: '/services/ceramic-coating', label: 'Ceramic Coating' },
      { href: '/services/interior-deep-cleaning', label: 'Interior Deep Cleaning' },
      { href: '/services/headlight-restoration-wash-packages', label: 'Headlight Restoration & Wash' },
      { href: '/services/custom-graphics', label: 'Custom Graphics' },
    ]
  },
  { href: '/gallery', label: 'Gallery' },
  { href: '/pricing', label: 'Offers & Pricing' },
  { href: '/warranty', label: 'Warranty' },
  { href: '/contact', label: 'Contact' },
];
