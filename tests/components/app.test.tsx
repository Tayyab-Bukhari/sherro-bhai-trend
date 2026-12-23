import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';

import App from '@/app/App';
import { REVEAL_DELAY_MS } from '@/features/quiz/hooks/useQuizGame';
import { useQuizStore } from '@/features/quiz/store/quizStore';
import { useSettingsStore } from '@/features/settings/store/settingsStore';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

const advance = (ms: number) =>
  act(async () => {
    await jest.advanceTimersByTimeAsync(ms);
  });

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

async function openQuiz() {
  render(<App />);
  fireEvent.press(screen.getByTestId('play-button'));
  await advance(1000);
}

const answerIndex = () => {
  const { questions, stageIndex } = useQuizStore.getState();
  return questions[stageIndex].answerIndex;
};

it('plays a correct answer through to the next stage', async () => {
  await openQuiz();
  expect(screen.getByText(/Stage 1 \/ 20/)).toBeTruthy();

  fireEvent.press(screen.getByTestId(`option-${answerIndex()}`));
  fireEvent.press(screen.getByText('Lock Answer'));
  expect(
    screen.getByTestId('lock-button').props.accessibilityState.disabled,
  ).toBe(true);
  await advance(REVEAL_DELAY_MS);

  fireEvent.press(screen.getByTestId('next-button'));
  expect(screen.getByText(/Stage 2 \/ 20/)).toBeTruthy();
});

it('ends the game when the timer runs out', async () => {
  await openQuiz();
  for (let second = 0; second < 31; second++) {
    await advance(1000);
  }
  fireEvent.press(screen.getByTestId('result-button'));
  await advance(1000);
  expect(screen.getByText('Result: timeout')).toBeTruthy();
});

it('switches theme from settings', async () => {
  render(<App />);
  fireEvent.press(screen.getByTestId('themes-button'));
  fireEvent.press(screen.getByTestId('theme-daylight'));
  expect(useSettingsStore.getState().themeId).toBe('daylight');
  await advance(1000);
});
