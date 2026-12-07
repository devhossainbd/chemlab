import React from 'react';
import { Pressable, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Mode, useTheme } from '../theme/ThemeProvider';
import { radius } from '../theme/tokens';

const NEXT: Record<Mode, Mode> = { system: 'light', light: 'dark', dark: 'system' };
const ICON = { system: 'contrast-outline', light: 'sunny-outline', dark: 'moon-outline' } as const;

export function ThemeToggle({ compact }: { compact?: boolean }) {
  const { mode, setMode, colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Theme: ${mode}. Switch to ${NEXT[mode]}`}
      onPress={() => setMode(NEXT[mode])}
      style={{ flexDirection: 'row', alignItems: 'center', justifyContent: compact ? 'center' : 'flex-start', gap: 12, padding: 10, borderRadius: radius.md }}>
      <Ionicons name={ICON[mode]} size={20} color={colors.muted} />
      {!compact && <Text style={{ color: colors.muted, fontSize: 14 }}>Theme: {mode}</Text>}
    </Pressable>
  );
}
