// PLACEHOLDER: wiring only. Replace the markup with the supplied design.
// Data for the design: quizApi.getLiveStats(), quizApi.getLeaderboard(), bestPrize.
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';

import type { RootStackParamList } from '@/app/navigation/types';
import { AppButton, AppText, Screen } from '@/components/ui';

export function HomeScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'Home'>) {
  return (
    <Screen testID="home-screen">
      <AppText>Gop Gop Milinare</AppText>
      <AppButton
        testID="play-button"
        label="Play Now"
        onPress={() => navigation.navigate('Quiz')}
      />
      <AppButton
        testID="themes-button"
        label="Themes"
        variant="outline"
        onPress={() => navigation.navigate('Settings')}
      />
    </Screen>
  );
}
