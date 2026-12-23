import { useEffect, useRef, useState } from 'react';

/** Seconds left. Restarts when `resetKey` changes, pauses when not running. */
export function useCountdown(
  seconds: number,
  resetKey: number,
  running: boolean,
  onExpire: () => void,
) {
  const [timer, setTimer] = useState({ key: resetKey, left: seconds });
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
    const id = setTimeout(
      () => setTimer({ key: resetKey, left: left - 1 }),
      1000,
    );
    return () => clearTimeout(id);
  }, [left, resetKey, running]);

  return left;
}
