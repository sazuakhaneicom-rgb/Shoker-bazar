import { useTheme } from '../../context/ThemeContext';
import { resolveBrandLogo } from '../../utils/brandAssets';

/**
 * Renders the appropriate Shokher-Bazar brand logo mark or full wordmark
 * automatically matching light/dark surface contrast unless overridden.
 */
export default function BrandLogo({
  variant = 'icon', // 'icon' | 'full'
  surface = 'auto', // 'auto' | 'light' | 'dark'
  overrideSrc = '',
  alt = 'শখের বাজার — Shokher-Bazar',
  className = 'h-10 w-auto object-contain',
}) {
  const { isDark: themeIsDark } = useTheme();
  const isDark = surface === 'auto' ? themeIsDark : surface === 'dark';
  const src = resolveBrandLogo({ variant, isDark, overrideSrc });

  return <img src={src} alt={alt} className={className} />;
}

