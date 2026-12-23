// PLACEHOLDER: wiring only. Replace the markup with the supplied design.
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';

import type { RootStackParamList } from '@/app/navigation/types';
import { AppButton, AppText, Screen } from '@/components/ui';

import { formatPrize, TOTAL_STAGES } from '../engine/ladder';
import { useQuizGame } from '../hooks/useQuizGame';

export function QuizScreen({
  navigation,
}: NativeStackScreenProps<RootStackParamList, 'Quiz'>) {
  const game = useQuizGame();
  const { question, status } = game;

  if (game.loading || !question) {
    return (
      <Screen testID="quiz-screen">
        <AppText>{game.error ?? 'Loading...'}</AppText>
        {game.error ? (
          <AppButton label="Try Again" onPress={game.start} />
        ) : null}
      </Screen>
    );
  }

  const playing = status === 'playing';

  return (
    <Screen testID="quiz-screen">
      <AppText>
        Stage {game.stageIndex + 1} / {TOTAL_STAGES} - {formatPrize(game.prize)}{' '}
        - {game.secondsLeft}s
      </AppText>
      <AppText>{game.dialogue.text}</AppText>
      <AppText>{question.text}</AppText>
      {question.options.map((option, index) =>
        game.hidden.includes(index) ? null : (
          <AppButton
            key={`${question.id}-${index}`}
            testID={`option-${index}`}
            label={`${option}${game.selected === index ? ' (selected)' : ''}${
              game.poll ? ` ${game.poll[index]}%` : ''
            }`}
            variant="outline"
            disabled={!playing}
            onPress={() => game.select(index)}
          />
        ),
      )}
      <AppButton
        testID="lock-button"
        label="Lock Answer"
        disabled={!playing || game.selected === null}
        onPress={game.lock}
      />
      {(['fiftyFifty', 'audience', 'sherro'] as const).map(lifeline => (
        <AppButton
          key={lifeline}
          label={lifeline}
          variant="ghost"
          disabled={!playing || game.usedLifelines.includes(lifeline)}
          onPress={() => game.applyLifeline(lifeline)}
        />
      ))}
      {playing && game.stageIndex > 0 ? (
        <AppButton label="Walk Away" variant="ghost" onPress={game.walkAway} />
      ) : null}
      {status === 'correct' ? (
        <AppButton
          testID="next-button"
          label="Next Question"
          onPress={game.next}
        />
      ) : null}
      {game.isOver ? (
        <AppButton
          testID="result-button"
          label="See Result"
          onPress={() => navigation.replace('Result')}
        />
      ) : null}
    </Screen>
  );
}
