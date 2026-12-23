import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { AssetsScreen } from '@/features/assets/screens/AssetsScreen';
import { membersOnly } from '@/features/auth/components/membersOnly';
import { SignInScreen } from '@/features/auth/screens/SignInScreen';
import { DialoguesScreen } from '@/features/dialogue/screens/DialoguesScreen';
import { HomeScreen } from '@/features/home/screens/HomeScreen';
import { OnboardingScreen } from '@/features/onboarding/screens/OnboardingScreen';
import { EditProfileScreen } from '@/features/player/screens/EditProfileScreen';
import { ProfileScreen } from '@/features/player/screens/ProfileScreen';
import { CorrectScreen } from '@/features/quiz/screens/CorrectScreen';
import { JackpotScreen } from '@/features/quiz/screens/JackpotScreen';
import { PrizeTreeScreen } from '@/features/quiz/screens/PrizeTreeScreen';
import { QuizScreen } from '@/features/quiz/screens/QuizScreen';
import { WrongScreen } from '@/features/quiz/screens/WrongScreen';
import { SpinWheelScreen } from '@/features/rewards/screens/SpinWheelScreen';
import { SettingsScreen } from '@/features/settings/screens/SettingsScreen';
import { SplashScreen } from '@/features/splash/screens/SplashScreen';
import { useTheme } from '@/theme';

import { TabBar } from './TabBar';
import type { RootStackParamList, TabParamList } from './types';

const Root = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<TabParamList>();

const noHeader = { headerShown: false };
/** Results can't be swiped away; their buttons decide what happens next. */
const result = { gestureEnabled: false, animation: 'fade' } as const;

const GuardedQuiz = membersOnly(QuizScreen, {
  message: 'Log in to play the 20-stage quiz and win prizes.',
  back: true,
});
const GuardedPrizeTree = membersOnly(PrizeTreeScreen, {
  message: 'Log in to track your stages and claim winnings.',
  back: true,
});
const GuardedSpinWheel = membersOnly(SpinWheelScreen, {
  message: 'Log in to spin the wheel for daily rewards.',
  back: true,
});
const GuardedAssets = membersOnly(AssetsScreen, {
  message: "Log in to see and unlock Sherro Bhai's luxury assets.",
});

const renderTabBar = (props: BottomTabBarProps) => <TabBar {...props} />;

function MainTabs() {
  return (
    <Tabs.Navigator screenOptions={noHeader} tabBar={renderTabBar}>
      <Tabs.Screen name="Home" component={HomeScreen} />
      <Tabs.Screen name="Dialogues" component={DialoguesScreen} />
      <Tabs.Screen name="Assets" component={GuardedAssets} />
      <Tabs.Screen name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}

export function RootNavigator() {
  const { colors, isDark } = useTheme();
  const base = isDark ? DarkTheme : DefaultTheme;

  return (
    <NavigationContainer
      theme={{
        ...base,
        colors: {
          ...base.colors,
          background: colors.background,
          primary: colors.primary,
        },
      }}
    >
      <Root.Navigator screenOptions={noHeader}>
        <Root.Screen name="Splash" component={SplashScreen} />
        <Root.Screen
          name="Onboarding"
          component={OnboardingScreen}
          initialParams={{ page: 0 }}
        />
        <Root.Screen name="SignIn" component={SignInScreen} />
        <Root.Screen name="Main" component={MainTabs} />
        {/* Outside the tabs, so they fill the screen. */}
        <Root.Screen name="Quiz" component={GuardedQuiz} />
        <Root.Screen name="PrizeTree" component={GuardedPrizeTree} />
        <Root.Screen name="SpinWheel" component={GuardedSpinWheel} />
        <Root.Screen
          name="Correct"
          component={CorrectScreen}
          options={result}
        />
        <Root.Screen name="Wrong" component={WrongScreen} options={result} />
        <Root.Screen
          name="Jackpot"
          component={JackpotScreen}
          options={result}
        />
        <Root.Screen name="Settings" component={SettingsScreen} />
        <Root.Screen name="EditProfile" component={EditProfileScreen} />
      </Root.Navigator>
    </NavigationContainer>
  );
}
