import { useWindowDimensions } from 'react-native';

export type LayoutKind = 'mobile' | 'tablet' | 'desktop';

/** mobile < 768 (bottom nav) | tablet 768-1099 (icon rail) | desktop >= 1100 (full sidebar) */
export function useLayout(): LayoutKind {
  const { width } = useWindowDimensions();
  if (width >= 1100) return 'desktop';
  if (width >= 768) return 'tablet';
  return 'mobile';
}
