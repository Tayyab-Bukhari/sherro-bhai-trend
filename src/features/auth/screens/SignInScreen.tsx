import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { RootStackParamList } from '@/app/navigation/types';
import {
  AppButton,
  AppText,
  AppTextField,
  IconButton,
  Screen,
  showDialog,
} from '@/components/ui';
import { useSessionStore } from '@/features/auth/store/sessionStore';
import { CharacterAvatar } from '@/features/dialogue/components/CharacterAvatar';
import { useSettingsStore } from '@/features/settings/store/settingsStore';
import { cardEdge, radius, spacing, useTheme, type ThemeColors } from '@/theme';

const comingSoon = (feature: string) =>
  showDialog('Coming soon', `${feature} is not available yet.`);

function Link({
  label,
  color,
  onPress,
}: {
  label: string;
  color: keyof ThemeColors;
  onPress: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" hitSlop={12} onPress={onPress}>
      <AppText variant="labelSm" color={color}>
        {label}
      </AppText>
    </Pressable>
  );
}

/**
 * Dummy sign in: there is no auth backend. The email or phone names a local
 * account; the password is never stored or sent.
 */
export function SignInScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'SignIn'>) {
  const { colors } = useTheme();
  const completeOnboarding = useSettingsStore(s => s.completeOnboarding);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const signIn = useSessionStore(s => s.signIn);
  const continueAsGuest = useSessionStore(s => s.continueAsGuest);

  const enterApp = (as: 'user' | 'guest') => {
    if (as === 'user') {
      signIn(identifier);
    } else {
      continueAsGuest();
    }
    completeOnboarding();
    navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  };
  const rule = [styles.rule, { backgroundColor: colors.outlineVariant }];

  return (
    <Screen testID="signin-screen">
      <View style={styles.header}>
        <View style={styles.side}>
          {navigation.canGoBack() && (
            <IconButton
              icon="arrow-left"
              label="Back"
              size={44}
              onPress={() => navigation.goBack()}
            />
          )}
        </View>
        <AppText
          variant="heading"
          color="secondary"
          style={styles.brand}
          center
        >
          GOP GOP MILINARE
        </AppText>
        <View style={[styles.side, styles.sideEnd]}>
          <Link
            label="Guest"
            color="primary"
            onPress={() => enterApp('guest')}
          />
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.intro}>
          <CharacterAvatar speaker="sherro" size={64} borderWidth={2} />
          <View style={styles.introText}>
            <AppText variant="heading" accessibilityRole="header">
              CLAIM YOUR HOT SEAT
            </AppText>
            <AppText variant="bodySm" color="onSurfaceMuted">
              Sign in to save your 20-stage streak and Gop Gop vault.
            </AppText>
          </View>
        </View>

        <View
          style={[
            cardEdge(colors),
            styles.card,
            { backgroundColor: colors.surfaceContainer },
          ]}
        >
          <View style={styles.field}>
            <AppText variant="labelSm">Phone or Email</AppText>
            <AppTextField
              testID="identifier-input"
              accessibilityLabel="Phone or Email"
              placeholder="sherro.fan@gopgop.app"
              value={identifier}
              onChangeText={setIdentifier}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="username"
              textContentType="username"
              keyboardType="email-address"
            />
          </View>

          <View style={styles.field}>
            <View style={styles.labelRow}>
              <AppText variant="labelSm">Password</AppText>
              <Link
                label="Forgot password?"
                color="primary"
                onPress={() => comingSoon('Password reset')}
              />
            </View>
            <AppTextField
              testID="password-input"
              accessibilityLabel="Password"
              placeholder="Your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="current-password"
              textContentType="password"
              accessory={
                <IconButton
                  icon="eye"
                  label={showPassword ? 'Hide password' : 'Show password'}
                  size={32}
                  iconSize={15}
                  color="onSurfaceMuted"
                  background="surfaceContainerLowest"
                  onPress={() => setShowPassword(v => !v)}
                />
              }
            />
          </View>

          <AppButton
            testID="signin-button"
            label="Enter Hot Seat"
            variant="cta"
            icon="bolt"
            disabled={!identifier.trim() || !password}
            onPress={() => enterApp('user')}
          />

          <View style={styles.divider}>
            <View style={rule} />
            <AppText variant="caption" color="onSurfaceMuted">
              OR CONTINUE WITH
            </AppText>
            <View style={rule} />
          </View>

          <View style={styles.providers}>
            <AppButton
              label="Google"
              variant="tonal"
              icon="account"
              iconPosition="left"
              iconColor="secondary"
              onPress={() => comingSoon('Google sign in')}
              style={styles.provider}
            />
            <AppButton
              label="Phone OTP"
              variant="tonal"
              icon="mobile"
              iconPosition="left"
              iconColor="primary"
              onPress={() => comingSoon('Phone OTP')}
              style={styles.provider}
            />
          </View>
        </View>
      </View>

      <View style={styles.signup}>
        <AppText variant="bodySm" color="onSurfaceMuted">
          New challenger?
        </AppText>
        <Link
          label="Create VIP Pass"
          color="secondary"
          onPress={() => comingSoon('Sign up')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center' },
  side: { width: 52 },
  sideEnd: { alignItems: 'flex-end' },
  brand: { flex: 1 },
  body: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.xl,
    paddingVertical: spacing.md,
  },
  intro: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  introText: { flex: 1 },
  card: { borderRadius: radius.md, padding: spacing.lg, gap: spacing.lg },
  field: { gap: spacing.sm },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between' },
  divider: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  rule: { flex: 1, height: 1 },
  providers: { flexDirection: 'row', gap: spacing.sm },
  provider: { flex: 1, minHeight: 44, paddingHorizontal: spacing.sm },
  signup: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xs,
    paddingBottom: spacing.sm,
  },
});
