import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '../../src/components/Screen';
import { Card } from '../../src/components/Card';
import { EmptyState } from '../../src/components/EmptyState';
import { NAV } from '../../src/constants/nav';

// Placeholder for every section not built yet. A real file such as app/(app)/inventory.tsx
// takes priority over this route automatically.
export default function SectionPlaceholder() {
  const { section } = useLocalSearchParams<{ section: string }>();
  const item = NAV.find((n) => n.slug === section);
  if (!item) {
    return (
      <Screen title="Page not found">
        <Card><EmptyState icon="alert-circle-outline" title="This page does not exist" body="Use the navigation to go back to a section." /></Card>
      </Screen>
    );
  }
  return (
    <Screen title={item.title} subtitle={item.blurb}>
      <Card><EmptyState icon={item.icon} title="Not built yet" body={`This section is planned for milestone ${item.milestone}.`} /></Card>
    </Screen>
  );
}
