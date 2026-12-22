import bkashLogo from '../assets/payments/bkash.png';
import nagadLogo from '../assets/payments/nagad.png';
import rocketLogo from '../assets/payments/rocket.png';

function buildActionMeta(type = 'Send Money (Personal)') {
  const isMerchant = /merchant|^payment\b/i.test(type);
  return {
    type,
    isMerchant,
    actionLabelBn: isMerchant ? 'পেমেন্ট করুন' : 'সেন্ড মানি করুন',
    actionLabelEn: isMerchant ? 'Payment' : 'Send Money',
    modeBadge: isMerchant ? 'Merchant Payment' : 'Send Money',
  };
}

export function getMfsMethods(paymentMethods = {}) {
  return [
    {
      id: 'bkash',
      enabled: paymentMethods.bkashEnabled !== false,
      name: 'bKash',
      nameBn: 'বিকাশ',
      logo: bkashLogo,
      number: paymentMethods.bkashNumber || '01772570807',
      ...buildActionMeta(paymentMethods.bkashType || 'Send Money (Personal)'),
      primaryColor: '#e2136e',
      borderClass: 'border-[#e2136e]',
      ringClass: 'ring-[#e2136e]/20',
      badgeBg: '#e2136e',
    },
    {
      id: 'nagad',
      enabled: paymentMethods.nagadEnabled !== false,
      name: 'Nagad',
      nameBn: 'নগদ',
      logo: nagadLogo,
      number: paymentMethods.nagadNumber || '01772570807',
      ...buildActionMeta(paymentMethods.nagadType || 'Send Money (Personal)'),
      primaryColor: '#ed1c24',
      borderClass: 'border-[#ed1c24]',
      ringClass: 'ring-[#ed1c24]/20',
      badgeBg: '#ed1c24',
    },
    {
      id: 'rocket',
      enabled: paymentMethods.rocketEnabled !== false,
      name: 'Rocket',
      nameBn: 'রকেট',
      logo: rocketLogo,
      number: paymentMethods.rocketNumber || '01772570807',
      ...buildActionMeta(paymentMethods.rocketType || 'Send Money (Personal)'),
      primaryColor: '#8c3494',
      borderClass: 'border-[#8c3494]',
      ringClass: 'ring-[#8c3494]/20',
      badgeBg: '#8c3494',
    },
  ];
}
