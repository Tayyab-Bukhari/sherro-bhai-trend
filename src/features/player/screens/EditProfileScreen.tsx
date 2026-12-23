import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppText,
  AppTextField,
  Screen,
  TopBar,
} from '@/components/ui';
import {
  useProfileEdits,
  useSessionStore,
  type AvatarId,
} from '@/features/auth/store/sessionStore';
import { quizApi } from '@/services/api/quizApi';
import { useApi } from '@/services/api/useApi';
import { cardEdge, radius, spacing, useTheme } from '@/theme';

import { PLAYER_AVATARS, PlayerAvatar } from '../components/PlayerAvatar';

export function EditProfileScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const edits = useProfileEdits();
  const updateProfile = useSessionStore(s => s.updateProfile);
  const { data: profile } = useApi(useCallback(() => quizApi.getProfile(), []));
  const [name, setName] = useState(edits?.name ?? '');
  const [title, setTitle] = useState(edits?.title ?? '');
  const [avatar, setAvatar] = useState<AvatarId>(edits?.avatar ?? 'player');

  // Fill in the dummy values once they arrive.
  useEffect(() => {
    if (profile) {
      setName(current => current || profile.name);
      setTitle(current => current || profile.title);
    }
  }, [profile]);

  const save = () => {
    updateProfile({ name: name.trim(), title: title.trim(), avatar });
    navigation.goBack();
  };

  return (
    <Screen
      testID="edit-profile-screen"
      header={
        <TopBar title="EDIT PROFILE" onBack={() => navigation.goBack()} />
      }
    >
      <View
        style={[
          cardEdge(colors),
          styles.card,
          { backgroundColor: colors.surfaceContainer },
        ]}
      >
        <AppText variant="labelSm">Choose your avatar</AppText>
        <View style={styles.avatars}>
          {PLAYER_AVATARS.map(({ id, label }) => (
            <Pressable
              key={id}
              testID={`avatar-${id}`}
              accessibilityRole="radio"
              accessibilityState={{ selected: avatar === id }}
              onPress={() => setAvatar(id)}
              style={styles.choice}
            >
              <PlayerAvatar
                avatar={id}
                size={64}
                borderWidth={avatar === id ? 3 : 1}
                borderColor={avatar === id ? 'secondary' : 'outlineVariant'}
              />
              <AppText
                variant="caption"
                color={avatar === id ? 'secondary' : 'onSurfaceMuted'}
              >
                {label}
              </AppText>
            </Pressable>
          ))}
        </View>

        <View style={styles.field}>
          <AppText variant="labelSm">Name</AppText>
          <AppTextField
            testID="name-input"
            accessibilityLabel="Name"
            value={name}
            onChangeText={setName}
            maxLength={30}
          />
        </View>
        <View style={styles.field}>
          <AppText variant="labelSm">Tagline</AppText>
          <AppTextField
            testID="title-input"
            accessibilityLabel="Tagline"
            value={title}
            onChangeText={setTitle}
            maxLength={40}
          />
        </View>
      </View>

      <AppButton
        testID="save-profile"
        label="Save Profile"
        variant="cta"
        disabled={!name.trim()}
        onPress={save}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.lg, gap: spacing.lg, borderRadius: radius.md },
  avatars: { flexDirection: 'row', justifyContent: 'space-around' },
  choice: { alignItems: 'center', gap: spacing.xs },
  field: { gap: spacing.sm },
});
