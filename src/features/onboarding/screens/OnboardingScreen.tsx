import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { RootStackParamList } from '@/app/navigation/types';
import { AppButton, AppText, IconButton, Screen } from '@/components/ui';
import { spacing } from '@/theme';

import { DialoguesPage } from '../components/DialoguesPage';
import { LifelinesPage } from '../components/LifelinesPage';
import { PageDots } from '../components/PageDots';
import { StagesPage } from '../components/StagesPage';

const PAGES = [
  { Content: StagesPage, next: 'Next: Meet Lifelines' },
  { Content: LifelinesPage, next: 'Next: Famous Dialogues' },
  { Content: DialoguesPage, next: 'Get Started' },
];

/** One route per page, so the system back gesture steps back a page. */
export function OnboardingScreen({
  navigation,
  route,
}: NativeStackScreenProps<RootStackParamList, 'Onboarding'>) {
  const { page } = route.params;
  const { Content, next } = PAGES[page];

  const advance = () =>
    page < PAGES.length - 1
      ? navigation.push('Onboarding', { page: page + 1 })
      : navigation.navigate('SignIn');

  return (
    <Screen testID={`onboarding-${page}`} scroll={false}>
      <View style={styles.header}>
        <PageDots count={PAGES.length} index={page} />
        <Pressable
          testID={`skip-button-${page}`}
          accessibilityRole="button"
          hitSlop={12}
          onPress={() => navigation.navigate('SignIn')}
          style={styles.skip}
        >
          <AppText variant="labelSm" color="onSurfaceMuted">
            Skip
          </AppText>
        </Pressable>
      </View>

      <View style={styles.body}>
        <Content />
      </View>

      <View style={styles.footer}>
        {page > 0 && (
          <IconButton
            icon="arrow-left"
            label="Back"
            onPress={() => navigation.goBack()}
          />
        )}
        <AppButton
          testID={`next-page-${page}`}
          label={next}
          variant="cta"
          icon="arrow-right"
          onPress={advance}
          style={styles.next}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  skip: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
  body: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.xl,
    paddingVertical: spacing.md,
  },
  footer: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  next: { flex: 1 },
});
