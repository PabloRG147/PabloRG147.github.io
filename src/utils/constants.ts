/**
 * Site-wide constants.
 *
 * ✏️  Edit these to personalize your portfolio.
 *     These are used by the Navbar, Footer, SEO meta tags, etc.
 */

export const SITE_TITLE = 'Pablo De Robledo — Portfolio';
export const SITE_DESCRIPTION =
  'I build software and explore how quantum algorithms can help tackle practical problems, like finding better routes.';

/** Navigation links shown in the Navbar */
export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Posts', href: '/posts' },
  { label: 'Projects', href: '/projects' },
] as const;

/** Available themes — must match filenames in src/styles/themes/ */
export const THEMES = [
  { id: 'classic', label: 'Classic' },
  { id: 'bold', label: 'Bold' },
  { id: 'mono', label: 'Mono' },
  { id: 'retro', label: 'Retro Mac' },
  { id: 'futura', label: 'Futura' },
  { id: 'finance', label: 'Finance' },
  { id: 'quant', label: 'Quant' },
  { id: 'math', label: 'Math' },
  { id: 'steampunk', label: 'Steampunk' },
] as const;

export const DEFAULT_THEME = 'classic';

/** OG Image fallback */
export const OG_IMAGE = '/og-image.png';
