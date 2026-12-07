import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { radius, space } from '../theme/tokens';

type Props = { label: string; value: string; caption: string; tone: 'primary' | 'warn' | 'danger' | 'info' };

/** The colored pad on top echoes a pH test strip; tone tells you what the number means. */
export function StatTile({ label, value, caption, tone }: Props) {
  const { colors } = useTheme();
  return (
    <View style={{ flexGrow: 1, flexBasis: 160, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.lg, overflow: 'hidden' }}>
      <View style={{ height: 8, backgroundColor: colors[tone] }} />
      <View style={{ padding: space.lg, gap: space.xs }}>
        <Text style={{ color: colors.muted, fontSize: 13 }}>{label}</Text>
        <Text style={{ color: colors.text, fontSize: 34, fontWeight: '700', letterSpacing: -0.5 }}>{value}</Text>
        <Text style={{ color: colors.muted, fontSize: 12 }}>{caption}</Text>
      </View>
    </View>
  );
}
