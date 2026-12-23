import React from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { spacing } from '@/theme';

export function PageCopy({ title, body }: { title: string; body: string }) {
  return (
    <View style={styles.root}>
      <AppText variant="heading" center accessibilityRole="header">
        {title}
      </AppText>
      <AppText variant="bodySm" color="onSurfaceMuted" center>
        {body}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({ root: { gap: spacing.sm } });
