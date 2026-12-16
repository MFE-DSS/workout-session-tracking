/**
 * MOB-01 — the native shell: four spaces in the SYSTEM tab bar (operator D1 + D2), AUREN tints, template icons.
 * Mounted by ConnectedApp only outside a workout: the workout is a full-screen path above the tabs (ADR-3).
 */
import { usePathname, useRouter } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import React, { useEffect } from 'react';
import { BackHandler } from 'react-native';

import { backInShell, Space } from '../native/shellNav';
import {palette} from '../ui/experience/tokens';

const SPACE_OF: Record<string, Space> = { '/': 'today', '/programmes': 'programs', '/progres': 'progress', '/profil': 'profile' };

export default function ShellLayout() {
  const router = useRouter();
  const pathname = usePathname();

  // spec « Retour Android dans la coque » — decided by the tested pure function, not by the tab bar's default
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      const action = backInShell({ space: SPACE_OF[pathname] ?? 'today', depth: 0 });
      if (action === 'first-space') {
        router.navigate('/');
        return true;
      }
      if (action === 'pop') {
        router.back();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [pathname, router]);

  return (
    <NativeTabs
      backgroundColor={palette.canvas}
      iconColor={{ default: palette.muted, selected: palette.action }}
      labelStyle={{ default: { color: palette.muted }, selected: { color: palette.action } }}
      indicatorColor={palette.surface2}
      labelVisibilityMode="labeled"
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon sf="house" md="home" />
        <NativeTabs.Trigger.Label>Aujourd’hui</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="programmes">
        <NativeTabs.Trigger.Icon sf="list.bullet.rectangle" md="list_alt" />
        <NativeTabs.Trigger.Label>Programmes</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="progres">
        <NativeTabs.Trigger.Icon sf="chart.xyaxis.line" md="show_chart" />
        <NativeTabs.Trigger.Label>Progrès</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profil">
        <NativeTabs.Trigger.Icon sf="person.crop.circle" md="account_circle" />
        <NativeTabs.Trigger.Label>Profil</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
