import React from 'react';
import {
  Platform,
  requireNativeComponent,
  StyleSheet,
  View,
  type ViewProps,
} from 'react-native';

import { useTheme } from '@/theme';

// iOS: our own UIVisualEffectView (ios/SherroBhai/SherroBlurView.m).
const NativeBlur =
  Platform.OS === 'ios'
    ? requireNativeComponent<ViewProps & { dark: boolean }>('SherroBlurView')
    : null;

// Android draws the blur filter itself, from Android 12 on.
const androidBlur = Platform.OS === 'android' && Number(Platform.Version) >= 31;

/**
 * Shows its children out of focus, as a backdrop. They cannot be touched and
 * screen readers skip them.
 */
export function Blurred({ children }: { children: React.ReactNode }) {
  const { colors, isDark } = useTheme();
  return (
    <View
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View
        collapsable={false}
        style={[styles.fill, androidBlur && styles.blur]}
      >
        {children}
      </View>
      {NativeBlur ? (
        <NativeBlur dark={isDark} style={StyleSheet.absoluteFill} />
      ) : (
        // A light wash; much stronger where no blur is available.
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: colors.background },
            androidBlur ? styles.wash : styles.cover,
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  blur: { filter: [{ blur: 6 }] },
  wash: { opacity: 0.3 },
  cover: { opacity: 0.92 },
});
