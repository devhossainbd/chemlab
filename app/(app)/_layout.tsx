import React from 'react';
import { Slot } from 'expo-router';
import { Shell } from '../../src/components/Shell';

// Milestone 2 adds an (auth) group and gates this one behind sign-in.
export default function AppLayout() {
  return (
    <Shell>
      <Slot />
    </Shell>
  );
}
