import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeProvider';
import { useLayout } from '../hooks/useLayout';
import { space } from '../theme/tokens';

type Props = { title: string; subtitle?: string; children: React.ReactNode };

export function Screen({ title, subtitle, children }: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const mobile = useLayout() === 'mobile';
  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ alignItems: 'center', paddingTop: insets.top + space.xl, paddingBottom: space.xxl * 2, paddingHorizontal: mobile ? space.lg : space.xxl }}>
      <View style={{ width: '100%', maxWidth: 1200, gap: space.xl }}>
        <View style={{ gap: space.xs }}>
          <Text accessibilityRole="header" style={{ color: colors.text, fontSize: mobile ? 26 : 32, fontWeight: '700', letterSpacing: -0.4 }}>{title}</Text>
          {subtitle ? <Text style={{ color: colors.muted, fontSize: 15 }}>{subtitle}</Text> : null}
        </View>
        {children}
      </View>
    </ScrollView>
  );
}
