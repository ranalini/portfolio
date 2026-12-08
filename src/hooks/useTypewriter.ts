import { useEffect, useState } from 'react';

interface TypewriterResult {
  displayed: string;
  done: boolean;
}

export function useTypewriter(
  text: string,
  speed = 38,
  startDelay = 600
): TypewriterResult {
  const [charCount, setCharCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setCharCount(0);
    setDone(false);

    let intervalId: ReturnType<typeof setInterval> | null = null;

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        setCharCount((prev) => {
          const next = prev + 1;
          if (next >= text.length) {
            if (intervalId) {
              clearInterval(intervalId);
            }
            setDone(true);
            return text.length;
          }
          return next;
        });
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [text, speed, startDelay]);

  return {
    displayed: text.slice(0, charCount),
    done,
  };
}
