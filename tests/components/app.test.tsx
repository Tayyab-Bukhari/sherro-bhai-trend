import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { NativeModules } from 'react-native';

import App from '@/app/App';
import { REVEAL_DELAY_MS } from '@/features/quiz/hooks/useQuizGame';
import { usePlayerStore } from '@/features/player/store/playerStore';
import { useSessionStore } from '@/features/auth/store/sessionStore';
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

/** Returning player: splash goes straight to Home. */
async function openHome() {
  useSettingsStore.setState({ hasOnboarded: true });
  useSessionStore.setState({ mode: 'user', accountId: 'a@b.co' });
  render(<App />);
  await advance(2000);
  fireEvent.press(screen.getByTestId('enter-button'));
  await advance(1000);
}

/** The quiz opens from the dashboard. */
async function openQuiz() {
  await openHome();
  await press('start-quiz');
}

async function press(testID: string, wait = 1000) {
  fireEvent.press(screen.getByTestId(testID));
  await advance(wait);
}

const answerIndex = () => {
  const { questions, stageIndex } = useQuizStore.getState();
  return questions[stageIndex].answerIndex;
};

async function answer(correct: boolean) {
  const index = correct ? answerIndex() : (answerIndex() + 1) % 4;
  fireEvent.press(screen.getByTestId(`option-${index}`));
  await press('lock-button', REVEAL_DELAY_MS);
  await advance(1000);
}

beforeEach(() => useQuizStore.setState({ status: 'idle', questions: [] }));

it('plays a correct answer through to the next stage', async () => {
  await openQuiz();
  expect(screen.getByText('STAGE 01/20')).toBeTruthy();
  await answer(true);
  expect(screen.getByTestId('correct-screen')).toBeTruthy();
  await press('next-button');
  expect(screen.getByText('STAGE 02/20')).toBeTruthy();
});

it('banks the winnings claimed from the prize tree', async () => {
  const before = usePlayerStore.getState().totalWinnings;
  await openQuiz();
  await answer(true);
  await press('prize-tree-button');
  await press('claim-last-button');
  await press('dialog-confirm');
  expect(usePlayerStore.getState().totalWinnings).toBe(before + 100);
  expect(screen.getByTestId('play-again')).toBeTruthy();
});

it('revives after a wrong answer, once', async () => {
  await openQuiz();
  await answer(false);
  expect(screen.getByTestId('wrong-screen')).toBeTruthy();
  await press('revive-button', 0);
  for (let second = 0; second < 4; second++) {
    await advance(1000);
  }
  await press('ad-reward');
  expect(useQuizStore.getState().status).toBe('playing');
  await answer(false);
  expect(screen.queryByTestId('revive-button')).toBeNull();
});

it('shows the wrong screen when the timer runs out', async () => {
  await openQuiz();
  for (let second = 0; second < 32; second++) {
    await advance(1000);
  }
  expect(screen.getByTestId('wrong-screen')).toBeTruthy();
});

it('gives a new game a full timer', async () => {
  await openQuiz();
  for (let second = 0; second < 32; second++) {
    await advance(1000);
  }
  await press('claim-button');
  await press('start-quiz');
  expect(screen.getByText(/^(30|29)s$/)).toBeTruthy();
  expect(useQuizStore.getState().status).toBe('playing');
});

it('opens every tab', async () => {
  await openHome();
  await press('tab-dialogues');
  const aura = usePlayerStore.getState().aura;
  await press('aura-button');
  expect(usePlayerStore.getState().aura).toBe(aura + 50);
  await press('play-entry', 0);
  expect(screen.getByText('Playing 0:02')).toBeTruthy();
  await press('tab-assets');
  expect(screen.getByText('24K Gold Royal Chopper')).toBeTruthy();
  await press('tab-profile');
  await press('profile-spin');
  await press('spin-button', 4000);
  expect(usePlayerStore.getState().spinsLeft).toBe(1);
  expect(screen.getByText('YOU WON!')).toBeTruthy();
  await press('dialog-confirm');
  expect(screen.queryByText('YOU WON!')).toBeNull();
});

it('switches theme from the profile', async () => {
  await openHome();
  await press('tab-profile');
  await press('themes-button');
  await press('theme-daylight');
  expect(useSettingsStore.getState().themeId).toBe('daylight');
});

it('walks a first-time player through onboarding and sign in', async () => {
  useSettingsStore.setState({ hasOnboarded: false });
  useSessionStore.setState({ mode: 'none', accountId: null, accounts: {} });
  render(<App />);
  await advance(2000);
  fireEvent.press(screen.getByTestId('enter-button'));
  await advance(1000);
  for (const page of [0, 1, 2]) {
    fireEvent.press(screen.getByTestId(`next-page-${page}`));
    await advance(1000);
  }

  const submit = () => screen.getByTestId('signin-button');
  expect(submit().props.accessibilityState.disabled).toBe(true);
  fireEvent.changeText(screen.getByTestId('identifier-input'), 'a@b.co');
  fireEvent.changeText(screen.getByTestId('password-input'), 'secret');
  fireEvent.press(submit());
  await advance(1000);

  expect(screen.getByTestId('home-screen')).toBeTruthy();
  expect(useSettingsStore.getState().hasOnboarded).toBe(true);
});

it('plays a clip and stops it on leaving the tab', async () => {
  const play = jest.fn(() => new Promise<null>(() => {}));
  const stop = jest.fn();
  NativeModules.SherroVoice = { play, stop };
  await openHome();
  await press('tab-dialogues');
  await press('play-entry', 0);
  expect(play).toHaveBeenCalledWith('voice_entry');
  await press('tab-home');
  expect(stop).toHaveBeenCalled();
  delete NativeModules.SherroVoice;
});
