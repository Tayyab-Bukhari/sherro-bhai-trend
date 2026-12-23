import React from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  View,
  type ImageSourcePropType,
} from 'react-native';
import { create } from 'zustand';

import { radius, spacing, useTheme } from '@/theme';

import { AppButton } from './AppButton';
import { AppText } from './AppText';

export type DialogButton = {
  text: string;
  style?: 'cancel';
  onPress?: () => void;
};

type Dialog = {
  title: string;
  message: string;
  buttons: DialogButton[];
  /** Round picture above the title. */
  image?: ImageSourcePropType;
};

const useDialogStore = create<{ dialog: Dialog | null }>(() => ({
  dialog: null,
}));

/** Themed stand-in for `Alert.alert`. Needs `DialogHost` mounted once. */
export function showDialog(
  title: string,
  message: string,
  buttons: DialogButton[] = [{ text: 'OK' }],
  image?: ImageSourcePropType,
) {
  useDialogStore.setState({ dialog: { title, message, buttons, image } });
}

const close = (then?: () => void) => {
  useDialogStore.setState({ dialog: null });
  then?.();
};

export function DialogHost() {
  const { colors } = useTheme();
  const dialog = useDialogStore(s => s.dialog);
  if (!dialog) {
    return null;
  }
  // The main action goes first, on top.
  const buttons = [...dialog.buttons].sort(
    (a, b) => Number(a.style === 'cancel') - Number(b.style === 'cancel'),
  );

  return (
    <Modal
      transparent
      statusBarTranslucent
      navigationBarTranslucent
      animationType="fade"
      onRequestClose={() => close()}
    >
      <View style={styles.root}>
        <View
          style={[
            StyleSheet.absoluteFill,
            styles.scrim,
            { backgroundColor: colors.surfaceContainerLowest },
          ]}
        />
        <View
          testID="dialog"
          accessibilityViewIsModal
          style={[
            styles.card,
            {
              backgroundColor: colors.surfaceContainer,
              borderColor: colors.secondary,
            },
          ]}
        >
          {dialog.image && (
            <Image
              source={dialog.image}
              style={[styles.image, { borderColor: colors.secondary }]}
            />
          )}
          <AppText
            variant="heading"
            color="secondary"
            center
            accessibilityRole="header"
          >
            {dialog.title}
          </AppText>
          <AppText color="onSurfaceMuted" center>
            {dialog.message}
          </AppText>
          <View style={styles.buttons}>
            {buttons.map(({ text, style, onPress }) => (
              <AppButton
                key={text}
                testID={`dialog-${style === 'cancel' ? 'cancel' : 'confirm'}`}
                label={text}
                variant={style === 'cancel' ? 'tonal' : 'cta'}
                onPress={() => close(onPress)}
              />
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'center', padding: spacing.xl },
  scrim: { opacity: 0.85 },
  card: {
    padding: spacing.xl,
    gap: spacing.md,
    borderWidth: 1,
    borderRadius: radius.lg,
  },
  image: {
    alignSelf: 'center',
    width: 96,
    height: 96,
    borderWidth: 2,
    borderRadius: radius.pill,
  },
  buttons: { gap: spacing.sm, marginTop: spacing.sm },
});
