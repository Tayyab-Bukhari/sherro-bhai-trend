import React from 'react';
import { StyleSheet, View } from 'react-native';

import { spacing } from '@/theme';

import { AppButton } from './AppButton';
import { AppText } from './AppText';

/** Stands in for content that is still loading, or failed to. */
export function LoadState({
  failed,
  onRetry,
}: {
  failed: boolean;
  onRetry: () => void;
}) {
  return (
    <View style={styles.root}>
      <AppText color="onSurfaceMuted" center>
        {failed ? 'Network problem. Please try again.' : 'Loading...'}
      </AppText>
      {failed && (
        <AppButton label="Try Again" variant="cta" onPress={onRetry} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'center', gap: spacing.lg },
});
