import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { Card } from '../../components/Card';
import { StatTile } from '../../components/StatTile';
import { EmptyState } from '../../components/EmptyState';
import { useTheme } from '../../theme/ThemeProvider';
import { useLayout } from '../../hooks/useLayout';
import { space } from '../../theme/tokens';
import type { IconName } from '../../constants/nav';

// No inventory exists yet, so every figure is "—" until it comes from real data (Milestone 2+).
const TILES = [
  { label: 'Chemicals tracked', tone: 'primary', caption: 'Import inventory to start' },
  { label: 'Low stock', tone: 'warn', caption: 'Below minimum stock' },
  { label: 'Expiring in 30 days', tone: 'danger', caption: 'By batch expiry date' },
  { label: 'Documents', tone: 'info', caption: 'SOP, TDS, SDS and COA files' },
] as const;

const ACTIONS: { title: string; body: string; icon: IconName; href: string }[] = [
  { title: 'Upload documents', body: 'Add SOPs, TDS, SDS or COA files', icon: 'cloud-upload-outline', href: '/documents' },
  { title: 'Import inventory', body: 'Preview an Excel file before saving', icon: 'download-outline', href: '/inventory' },
  { title: 'Ask the assistant', body: 'Search documents in plain language', icon: 'chatbubbles-outline', href: '/ai-assistant' },
  { title: 'Open calculators', body: 'Molarity, dilution, recipes', icon: 'calculator-outline', href: '/calculators' },
];

export function DashboardScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const mobile = useLayout() === 'mobile';
  const today = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <Screen title="Laboratory overview" subtitle={today}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.lg }}>
        {TILES.map((t) => <StatTile key={t.label} label={t.label} value="—" caption={t.caption} tone={t.tone} />)}
      </View>

      <View style={{ gap: space.md }}>
        <Text accessibilityRole="header" style={{ color: colors.text, fontSize: 18, fontWeight: '700' }}>Start here</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.md }}>
          {ACTIONS.map((a) => (
            <Pressable key={a.title} accessibilityRole="link" onPress={() => router.push(a.href as never)} style={{ flexGrow: 1, flexBasis: mobile ? '100%' : 240 }}>
              <Card style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
                <Ionicons name={a.icon} size={24} color={colors.primary} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.text, fontWeight: '600', fontSize: 15 }}>{a.title}</Text>
                  <Text style={{ color: colors.muted, fontSize: 13 }}>{a.body}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.muted} />
              </Card>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={{ flexDirection: mobile ? 'column' : 'row', gap: space.lg }}>
        <Card style={{ flex: 1 }}>
          <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700' }}>Needs attention</Text>
          <EmptyState icon="checkmark-circle-outline" title="Nothing to review" body="Low-stock and expiry alerts appear here once inventory is added." />
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700' }}>Recent activity</Text>
          <EmptyState icon="time-outline" title="No activity yet" body="Uploads, stock movements and assistant actions are logged here." />
        </Card>
      </View>
    </Screen>
  );
}
