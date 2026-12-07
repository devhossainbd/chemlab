import React, { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NAV, NavItem, isActive } from '../constants/nav';
import { useTheme } from '../theme/ThemeProvider';
import { radius, space } from '../theme/tokens';
import { ThemeToggle } from './ThemeToggle';

const MAIN = NAV.filter((n) => n.primary);
const MORE = NAV.filter((n) => !n.primary);

export function BottomNav() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const go = (item: NavItem) => { setOpen(false); router.push(item.href as never); };

  const Tab = ({ label, icon, active, onPress }: { label: string; icon: NavItem['icon']; active: boolean; onPress: () => void }) => (
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected: active }} onPress={onPress} style={{ flex: 1, alignItems: 'center', gap: 2, paddingVertical: 4 }}>
      <Ionicons name={icon} size={22} color={active ? colors.primary : colors.muted} />
      <Text style={{ fontSize: 11, color: active ? colors.primary : colors.muted, fontWeight: active ? '700' : '500' }}>{label}</Text>
    </Pressable>
  );

  return (
    <>
      <View style={{ flexDirection: 'row', backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 6, paddingBottom: Math.max(insets.bottom, 8) }}>
        {MAIN.map((item) => <Tab key={item.slug} label={item.short} icon={item.icon} active={isActive(pathname, item.href)} onPress={() => go(item)} />)}
        <Tab label="More" icon="ellipsis-horizontal" active={MORE.some((n) => isActive(pathname, n.href))} onPress={() => setOpen(true)} />
      </View>
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <Pressable accessibilityLabel="Close menu" style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' }} onPress={() => setOpen(false)}>
          <Pressable onPress={() => {}} style={{ backgroundColor: colors.surface, borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg, padding: space.lg, paddingBottom: insets.bottom + space.lg, gap: 2 }}>
            {MORE.map((item) => (
              <Pressable key={item.slug} accessibilityRole="link" onPress={() => go(item)} style={{ flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.md }}>
                <Ionicons name={item.icon} size={20} color={colors.muted} />
                <Text style={{ color: colors.text, fontSize: 15 }}>{item.title}</Text>
              </Pressable>
            ))}
            <ThemeToggle />
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
