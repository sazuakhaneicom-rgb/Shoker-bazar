import brandIconLight from '../assets/brand-icon.png';
import brandIconDark from '../assets/brand-icon-dark.png';
import brandFullLight from '../assets/brand-logo-full-light.png';
import brandFullDark from '../assets/brand-logo-full-dark.png';

import { assetUrl } from './assetUrl';

export const BRAND_ASSETS = {
  iconLight: brandIconLight,
  iconDark: brandIconDark,
  fullLight: brandFullLight,
  fullDark: brandFullDark,
  favicon: assetUrl('/favicon.png'),
};

export function resolveBrandLogo({
  variant = 'icon',
  isDark = false,
  overrideSrc = '',
} = {}) {
  if (overrideSrc) return overrideSrc;
  if (variant === 'full') {
    return isDark ? BRAND_ASSETS.fullDark : BRAND_ASSETS.fullLight;
  }
  return isDark ? BRAND_ASSETS.iconDark : BRAND_ASSETS.iconLight;
}

