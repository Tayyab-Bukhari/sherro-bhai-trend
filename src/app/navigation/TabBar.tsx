import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, Icon, type IconName } from '@/components/ui';
import { AdBanner } from '@/features/ads/components/AdBanner';
import { radius, spacing, useTheme } from '@/theme';

import type { TabParamList } from './types';

const TABS: Record<keyof TabParamList, { label: string; icon: IconName }> = {
  Home: { label: 'Home', icon: 'home' },
  Dialogues: { label: 'Dialogues', icon: 'tab-dialogues' },
  Assets: { label: 'Assets', icon: 'tab-assets' },
  Profile: { label: 'Profile', icon: 'tab-profile' },
};

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const { colors } = useTheme();
  const { bottom } = useSafeAreaInsets();

  return (
    <View style={{ backgroundColor: colors.surfaceContainerLowest }}>
      <AdBanner />
      <View
        style={[
          styles.row,
          {
            paddingBottom: Math.max(bottom, spacing.xs),
            borderColor: colors.surfaceContainerHighest,
          },
        ]}
      >
        {state.routes.map((route, index) => {
          const { label, icon } = TABS[route.name as keyof TabParamList];
          const active = state.index === index;
          const color = active ? 'onPrimaryContainer' : 'onSurfaceMuted';
          return (
            <Pressable
              key={route.key}
              testID={`tab-${label.toLowerCase()}`}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              onPress={() => {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!active && !event.defaultPrevented) {
                  navigation.navigate(route.name);
                }
              }}
              style={[
                styles.tab,
                active && { backgroundColor: colors.primaryContainer },
              ]}
            >
              <Icon name={icon} size={13} color={color} />
              <AppText variant="caption" color={color}>
                {label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.xs,
    borderTopWidth: 1,
  },
  tab: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    borderRadius: radius.md,
  },
});
