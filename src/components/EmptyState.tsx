import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeProvider';
import { space } from '../theme/tokens';
import { Button } from './Button';
import type { IconName } from '../constants/nav';

type Props = { icon: IconName; title: string; body: string; action?: { label: string; onPress: () => void } };

export function EmptyState({ icon, title, body, action }: Props) {
  const { colors } = useTheme();
  return (
    <View style={{ alignItems: 'center', gap: space.sm, paddingVertical: space.xl }}>
      <Ionicons name={icon} size={32} color={colors.muted} />
      <Text style={{ color: colors.text, fontSize: 16, fontWeight: '600' }}>{title}</Text>
      <Text style={{ color: colors.muted, fontSize: 14, textAlign: 'center', maxWidth: 360, lineHeight: 20 }}>{body}</Text>
      {action && <View style={{ marginTop: space.sm }}><Button variant="quiet" {...action} /></View>}
    </View>
  );
}
