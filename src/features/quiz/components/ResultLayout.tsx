import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText, Pill, Screen, type IconName } from '@/components/ui';
import { CharacterAvatar } from '@/features/dialogue/components/CharacterAvatar';
import { radius, spacing, useTheme, type ThemeColors } from '@/theme';

type Tone = {
  badge: string;
  icon: IconName;
  ring: keyof ThemeColors;
  fill: keyof ThemeColors;
  onFill: keyof ThemeColors;
};

type Props = {
  testID: string;
  tone: Tone;
  stageText: string;
  chip: { label: string; bg: keyof ThemeColors; fg: keyof ThemeColors };
  title: string;
  line: string;
  children: React.ReactNode;
  actions: React.ReactNode;
};

/** Shared frame for the right and wrong answer screens. */
export function ResultLayout({
  testID,
  tone,
  stageText,
  chip,
  title,
  line,
  children,
  actions,
}: Props) {
  const { colors } = useTheme();
  return (
    <Screen testID={testID}>
      <View style={styles.header}>
        <Pill
          label={tone.badge}
          icon={tone.icon}
          variant="caption"
          background={tone.fill}
          color={tone.onFill}
        />
        <AppText variant="monoSm" color={chip.fg}>
          {stageText}
        </AppText>
      </View>
      <View style={styles.body}>
        <View style={styles.hero}>
          <CharacterAvatar
            speaker="sherro"
            size={tone.ring === 'success' ? 140 : 124}
            borderColor={tone.ring}
            borderWidth={4}
          />
          <View style={[styles.chip, { backgroundColor: colors[chip.bg] }]}>
            <AppText variant="monoSm" color={tone.onFill}>
              {chip.label}
            </AppText>
          </View>
        </View>
        <AppText variant="heading" color={tone.ring} center>
          {title}
        </AppText>
        <AppText variant="bodySm" center>
          {line}
        </AppText>
        {children}
      </View>
      <View style={styles.actions}>{actions}</View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  body: { flex: 1, justifyContent: 'center', gap: spacing.md },
  hero: { alignItems: 'center' },
  chip: {
    marginTop: -spacing.lg,
    minHeight: 24,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
  },
  actions: { gap: spacing.sm },
});
