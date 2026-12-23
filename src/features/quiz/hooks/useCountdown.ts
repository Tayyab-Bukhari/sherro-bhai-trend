import { useEffect, useRef, useState } from 'react';

export type Clock = { key: string; left: number };

/**
 * Seconds left. Restarts when `resetKey` changes, pauses when not running.
 * Pass `saved` and `save` to carry on after the screen has been closed.
 */
export function useCountdown(
  seconds: number,
  resetKey: string,
  running: boolean,
  onExpire: () => void,
  saved?: Clock | null,
  save?: (clock: Clock) => void,
) {
  const [timer, setTimer] = useState<Clock>(
    () => saved ?? { key: resetKey, left: seconds },
  );
  const left = timer.key === resetKey ? timer.left : seconds;
  const expire = useRef(onExpire);
  expire.current = onExpire;

  useEffect(() => {
    if (!running) {
      return;
    }
    if (left <= 0) {
      expire.current();
      return;
    }
    const id = setTimeout(() => {
      const next = { key: resetKey, left: left - 1 };
      setTimer(next);
      save?.(next);
    }, 1000);
    return () => clearTimeout(id);
  }, [left, resetKey, running, save]);

  return left;
}
