import React from 'react';

export const channelBrands = {
  whatsapp: {
    label: 'WhatsApp',
    bg: 'rgba(37, 211, 102, 0.12)',
    color: '#16a34a',
  },
  sms: {
    label: 'SMS',
    bg: 'rgba(37, 99, 235, 0.12)',
    color: '#2563eb',
  },
  rcs: {
    label: 'RCS',
    bg: 'rgba(124, 58, 237, 0.12)',
    color: '#7c3aed',
  },
  email: {
    label: 'Email',
    bg: 'rgba(234, 67, 53, 0.12)',
    color: '#dc2626',
  },
  voice: {
    label: 'Voice',
    bg: 'rgba(14, 165, 233, 0.12)',
    color: '#0284c7',
  },
  chatbot: {
    label: 'Chatbot',
    bg: 'rgba(16, 185, 129, 0.12)',
    color: '#059669',
  },
};

export const channelBrandOrder = ['whatsapp', 'sms', 'rcs', 'email', 'voice'];

function ChannelBrandLogo({ brandKey, size = 22, className = '' }) {
  const brand = channelBrands[brandKey];
  if (!brand) return null;

  const svgProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    className,
    'aria-hidden': 'true',
  };

  switch (brandKey) {
    case 'whatsapp':
      return (
        <svg {...svgProps}>
          <path
            d="M12 2C6.48 2 2 6.26 2 11.5c0 1.88.58 3.63 1.57 5.1L2.2 21.8l5.38-1.4A10.2 10.2 0 0 0 12 21c5.52 0 10-4.26 10-9.5S17.52 2 12 2Z"
            fill="#25D366"
          />
          <path
            d="M16.5 14.3c-.25-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.28.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.45-1.36-1.7-.14-.25-.02-.38.1-.5.11-.11.25-.28.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.75-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.45-.59 1.65-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.47-.28Z"
            fill="#ffffff"
          />
        </svg>
      );
    case 'sms':
      return (
        <svg {...svgProps}>
          <rect x="2" y="4" width="20" height="15" rx="4" fill="#2563EB" />
          <path d="M6 19v3l4-3" fill="#2563EB" />
          <circle cx="8" cy="11.5" r="1.4" fill="#ffffff" />
          <circle cx="12" cy="11.5" r="1.4" fill="#ffffff" />
          <circle cx="16" cy="11.5" r="1.4" fill="#ffffff" />
        </svg>
      );
    case 'rcs':
      return (
        <svg {...svgProps}>
          <rect x="2" y="3" width="20" height="16" rx="4" fill="#7C3AED" />
          <path d="M7 9h10M7 13h6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <circle cx="17" cy="13" r="1.5" fill="#34D399" />
        </svg>
      );
    case 'email':
      return (
        <svg {...svgProps}>
          <rect x="2" y="4" width="20" height="16" rx="3.5" fill="#EA4335" />
          <path d="M3.5 6.5 12 13l8.5-6.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'voice':
      return (
        <svg {...svgProps}>
          <rect x="9" y="2" width="6" height="12" rx="3" fill="#0284C7" />
          <path d="M5 11a7 7 0 0 0 14 0" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M12 18v4M8.5 22h7" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg {...svgProps}>
          <rect x="3" y="4" width="18" height="15" rx="4" fill="#059669" />
          <circle cx="9.5" cy="11.5" r="1.4" fill="#ffffff" />
          <circle cx="14.5" cy="11.5" r="1.4" fill="#ffffff" />
        </svg>
      );
  }
}

export default ChannelBrandLogo;
