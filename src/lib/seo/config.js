export const SITE_CONFIG = {
  name: 'ConnectSkool',
  tagline: 'School ERP Software with Mobile App',
  url: 'https://www.connectskool.com',
  ogImage: '/assets/og-image.png',
  
  organization: {
    name: 'FounderCodes',
    phone: '+91-9236788668',
    email: 'sales@foundercodes.com',
    address: 'Gaur City Mall, Sector-4, Greater Noida, UP – 201318',
  },
};

export const WHATSAPP_CONFIG = {
  phone: '919236788668',
  message: 'Hi ConnectSkool, I would like to learn more about your School ERP solutions.',
};

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_CONFIG.phone}?text=${encodeURIComponent(WHATSAPP_CONFIG.message)}`;