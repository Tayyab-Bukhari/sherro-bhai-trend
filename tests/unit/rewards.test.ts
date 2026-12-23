import { usePlayerStore } from '@/features/player/store/playerStore';
import { spinRotation, WHEEL } from '@/features/rewards/engine/spin';

it('stops the chosen segment under the pointer', () => {
  let rotation = 0;
  WHEEL.forEach((_, index) => {
    const next = spinRotation(rotation, index);
    expect(next).toBeGreaterThan(rotation);
    const atPointer = (360 - (next % 360)) % 360;
    expect(Math.floor(atPointer / (360 / WHEEL.length))).toBe(index);
    rotation = next;
  });
});

it('spends a jackpot key once per new asset', () => {
  usePlayerStore.setState({ jackpotKeys: 1, unlocked: ['villa'] });
  usePlayerStore.getState().unlock('villa');
  expect(usePlayerStore.getState().jackpotKeys).toBe(1);
  usePlayerStore.getState().unlock('jet');
  usePlayerStore.getState().unlock('car');
  expect(usePlayerStore.getState().unlocked).toEqual(['villa', 'jet']);
});
