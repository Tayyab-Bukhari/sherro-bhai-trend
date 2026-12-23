import type { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  Home: undefined;
  Dialogues: undefined;
  Assets: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: { page: number };
  SignIn: undefined;
  Main: NavigatorScreenParams<TabParamList> | undefined;
  Quiz: undefined;
  PrizeTree: undefined;
  SpinWheel: undefined;
  Correct: undefined;
  Wrong: undefined;
  Jackpot: undefined;
  Settings: undefined;
  EditProfile: undefined;
};

/** Types `useNavigation()` everywhere. */
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
