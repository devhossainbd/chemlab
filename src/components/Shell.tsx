import React from 'react';
import { View } from 'react-native';
import { useLayout } from '../hooks/useLayout';
import { useTheme } from '../theme/ThemeProvider';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';

export function Shell({ children }: { children: React.ReactNode }) {
  const layout = useLayout();
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, flexDirection: layout === 'mobile' ? 'column' : 'row', backgroundColor: colors.bg }}>
      {layout !== 'mobile' && <Sidebar compact={layout === 'tablet'} />}
      <View style={{ flex: 1 }}>{children}</View>
      {layout === 'mobile' && <BottomNav />}
    </View>
  );
}
