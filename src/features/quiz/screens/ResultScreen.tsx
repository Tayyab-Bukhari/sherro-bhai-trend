// PLACEHOLDER: wiring only. Replace the markup with the supplied design.
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';

import type { RootStackParamList } from '@/app/navigation/types';
import { AppButton, AppText, Screen } from '@/components/ui';

import { formatPrize } from '../engine/ladder';
import { useQuizStore } from '../store/quizStore';

export function ResultScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'Result'>) {
  const status = useQuizStore(s => s.status);
  const winnings = useQuizStore(s => s.winnings);

  return (
    <Screen testID="result-screen">
      <AppText>Result: {status}</AppText>
      <AppText>{formatPrize(winnings)}</AppText>
      <AppButton
        label="Play Again"
        onPress={() => navigation.replace('Quiz')}
      />
      <AppButton
        label="Home"
        variant="outline"
        onPress={() => navigation.popToTop()}
      />
    </Screen>
  );
}
