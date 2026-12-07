import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NAV, isActive } from '../constants/nav';
import { useTheme } from '../theme/ThemeProvider';
import { radius, space } from '../theme/tokens';
import { ThemeToggle } from './ThemeToggle';

export function Sidebar({ compact }: { compact: boolean }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();
  return (
    <View style={{ width: compact ? 72 : 264, backgroundColor: colors.surface, borderRightWidth: 1, borderRightColor: colors.border, paddingTop: insets.top + space.lg, paddingBottom: insets.bottom + space.sm }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: compact ? 'center' : 'flex-start', gap: space.md, paddingHorizontal: space.lg, paddingBottom: space.lg }}>
        <View style={{ width: 36, height: 36, borderRadius: radius.md, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="flask" size={20} color={colors.onPrimary} />
        </View>
        {!compact && (
          <View>
            <Text style={{ color: colors.text, fontWeight: '700', fontSize: 15 }}>My Chemical Lab</Text>
            <Text style={{ color: colors.muted, fontSize: 12 }}>AI Assistant</Text>
          </View>
        )}
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ gap: 2, paddingHorizontal: space.sm }}>
        {NAV.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Pressable
              key={item.slug}
              accessibilityRole="link"
              accessibilityLabel={item.title}
              accessibilityState={{ selected: active }}
              onPress={() => router.push(item.href as never)}
              style={({ pressed }) => ({
                flexDirection: 'row', alignItems: 'center', justifyContent: compact ? 'center' : 'flex-start', gap: space.md,
                padding: 10, borderRadius: radius.md, backgroundColor: active || pressed ? colors.surfaceAlt : 'transparent',
              })}>
              <Ionicons name={item.icon} size={20} color={active ? colors.primary : colors.muted} />
              {!compact && <Text style={{ color: active ? colors.primary : colors.text, fontSize: 14, fontWeight: active ? '700' : '500' }}>{item.title}</Text>}
            </Pressable>
          );
        })}
      </ScrollView>
      <View style={{ paddingHorizontal: space.sm }}><ThemeToggle compact={compact} /></View>
    </View>
  );
}
