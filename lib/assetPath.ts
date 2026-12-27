export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://yuebikkk.github.io/yuebi-blog';
export const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_MODE === '1';

export function assetPath(path: string): string {
  if (!path || !path.startsWith('/')) return path;
  return `${BASE_PATH}${path}`;
}
