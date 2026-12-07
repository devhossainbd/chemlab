import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

export type IconName = ComponentProps<typeof Ionicons>['name'];
export type NavItem = {
  slug: string; title: string; short: string; href: string; icon: IconName;
  blurb: string; milestone: number; primary?: boolean;
};

export const NAV: NavItem[] = [
  { slug: 'index', title: 'Dashboard', short: 'Home', href: '/', icon: 'grid-outline', primary: true, milestone: 1, blurb: 'Stock, expiry and document status at a glance.' },
  { slug: 'ai-assistant', title: 'AI Assistant', short: 'Assistant', href: '/ai-assistant', icon: 'sparkles-outline', primary: true, milestone: 5, blurb: 'Ask questions about your documents and run lab commands.' },
  { slug: 'inventory', title: 'Chemical Inventory', short: 'Inventory', href: '/inventory', icon: 'flask-outline', primary: true, milestone: 6, blurb: 'Chemicals, batches, stock movements and alerts.' },
  { slug: 'documents', title: 'Documents Library', short: 'Documents', href: '/documents', icon: 'folder-open-outline', primary: true, milestone: 3, blurb: 'Upload, version and search every laboratory document.' },
  { slug: 'sop', title: 'SOP Management', short: 'SOP', href: '/sop', icon: 'clipboard-outline', milestone: 3, blurb: 'Standard operating procedures with version history.' },
  { slug: 'tds', title: 'TDS Library', short: 'TDS', href: '/tds', icon: 'document-text-outline', milestone: 3, blurb: 'Technical data sheets, searchable by product and property.' },
  { slug: 'sds', title: 'MSDS/SDS Library', short: 'SDS', href: '/sds', icon: 'shield-checkmark-outline', milestone: 3, blurb: 'Safety data sheets linked to inventory items.' },
  { slug: 'coa', title: 'COA Library', short: 'COA', href: '/coa', icon: 'ribbon-outline', milestone: 3, blurb: 'Certificates of analysis by batch and supplier.' },
  { slug: 'calculators', title: 'Laboratory Calculators', short: 'Calculators', href: '/calculators', icon: 'calculator-outline', milestone: 7, blurb: 'Normality, molarity, dilution, recipes and more, with steps shown.' },
  { slug: 'lab-tests', title: 'Lab Test Records', short: 'Lab tests', href: '/lab-tests', icon: 'analytics-outline', milestone: 8, blurb: 'pH, viscosity, hardness and performance test results.' },
  { slug: 'color-lab', title: 'Color Lab Records', short: 'Color lab', href: '/color-lab', icon: 'color-palette-outline', milestone: 8, blurb: 'Lab dips, dye recipes, L*a*b* values and Delta E.' },
  { slug: 'reports', title: 'Reports', short: 'Reports', href: '/reports', icon: 'stats-chart-outline', milestone: 9, blurb: 'Excel and PDF reports for stock, expiry and usage.' },
  { slug: 'settings', title: 'Settings', short: 'Settings', href: '/settings', icon: 'settings-outline', milestone: 2, blurb: 'Profile, roles, theme and backups.' },
];

export const isActive = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');
