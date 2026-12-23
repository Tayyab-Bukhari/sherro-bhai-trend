import { useCallback, useEffect, useState } from 'react';

/** Loads from `quizApi` on mount. `load` must be a stable function. */
export function useApi<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setFailed(false);
    load().then(
      result => active && setData(result),
      () => active && setFailed(true),
    );
    return () => {
      active = false;
    };
  }, [load, attempt]);

  return { data, failed, retry: useCallback(() => setAttempt(n => n + 1), []) };
}
