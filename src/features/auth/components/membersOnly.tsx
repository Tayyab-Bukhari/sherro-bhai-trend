import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppText, Blurred, Icon } from '@/components/ui';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import { useIsGuest } from '../store/sessionStore';

type Lock = {
  message: string;
  /** Screens reached from another screen need a way back; tabs do not. */
  back?: boolean;
};

function LockOverlay({ message, back }: Lock) {
  const navigation = useNavigation();
  const { colors } = useTheme();
  return (
    <View
      testID="locked-screen"
      style={[StyleSheet.absoluteFill, styles.overlay]}
    >
      <View
        style={[
          cardEdge(colors),
          styles.card,
          { backgroundColor: colors.surfaceContainer },
        ]}
      >
        <View
          style={[
            styles.badge,
            {
              backgroundColor: colors.surfaceContainerHigh,
              borderColor: colors.secondary,
            },
          ]}
        >
          <Icon name="lock" size={32} color="secondary" />
        </View>
        <AppText variant="heading" center accessibilityRole="header">
          LOCKED
        </AppText>
        <AppText variant="bodySm" color="onSurfaceMuted" center>
          {message}
        </AppText>
        <AppButton
          testID="locked-login"
          label="Log In"
          variant="cta"
          onPress={() => navigation.navigate('SignIn')}
        />
        {back && (
          <AppButton
            testID="locked-back"
            label="Go Back"
            variant="quiet"
            onPress={() => navigation.goBack()}
          />
        )}
      </View>
    </View>
  );
}

/**
 * Shows guests the real screen blurred, with a lock on top. It cannot be
 * touched; a screen with a timer has to pause itself for guests.
 */
export function membersOnly(Content: React.ComponentType, lock: Lock) {
  return function MembersOnly() {
    const guest = useIsGuest();
    if (!guest) {
      return <Content />;
    }
    return (
      <View style={styles.fill}>
        <Blurred>
          <Content />
        </Blurred>
        <LockOverlay {...lock} />
      </View>
    );
  };
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  overlay: {
    justifyContent: 'center',
    padding: spacing.lg,
  },
  card: { padding: spacing.xl, gap: spacing.md, borderRadius: radius.lg },
  badge: {
    alignSelf: 'center',
    width: 80,
    height: 80,
    borderWidth: 2,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
