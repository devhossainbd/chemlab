import React from 'react';
import { Pressable, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeProvider';
import { radius, space } from '../theme/tokens';
import type { IconName } from '../constants/nav';

type Props = { label: string; onPress: () => void; icon?: IconName; variant?: 'primary' | 'quiet' };

export function Button({ label, onPress, icon, variant = 'primary' }: Props) {
  const { colors } = useTheme();
  const primary = variant === 'primary';
  const fg = primary ? colors.onPrimary : colors.text;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.sm,
        paddingVertical: 10, paddingHorizontal: space.lg, borderRadius: radius.md,
        backgroundColor: primary ? colors.primary : colors.surfaceAlt, opacity: pressed ? 0.85 : 1,
      })}>
      {icon && <Ionicons name={icon} size={18} color={fg} />}
      <Text style={{ color: fg, fontWeight: '600', fontSize: 14 }}>{label}</Text>
    </Pressable>
  );
}
