import {
  initialPlayerData,
  type PlayerData,
} from '@/features/player/store/playerStore';

/**
 * The account for showing the app. Its first sign in on a device starts with
 * enough rewards to try every feature; later changes are saved as usual.
 * Sign in is dummy, so the password is only what to type: nothing checks it.
 */
export const demoAccount = {
  email: 'demo@gopgop.app',
  password: 'demo1234',
  bestPrize: 0,
  data: {
    ...initialPlayerData,
    recharges: 3,
    adSkips: 3,
    jackpotKeys: 3,
  } satisfies PlayerData,
};
