'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Typewriter that cycles a list of prompt strings: types a line, holds, deletes,
 * advances. Uses a self-scheduling setTimeout chain (variable per-keystroke
 * timing) and tears down cleanly on unmount. Under reduced motion it simply
 * shows the first prompt, fully typed and static.
 *
 * @param {string[]} prompts
 * @returns {string} the currently visible substring
 */
export function useTypingPrompt(prompts) {
  const reduced = useReducedMotion();
  const [text, setText] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    if (!Array.isArray(prompts) || prompts.length === 0) return undefined;

    if (reduced) {
      setText(prompts[0]);
      return undefined;
    }

    let promptIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let cancelled = false;

    const schedule = (fn, ms) => {
      if (cancelled) return;
      timerRef.current = setTimeout(fn, ms);
    };

    const step = () => {
      if (cancelled) return;
      const current = prompts[promptIndex];

      if (!deleting) {
        charIndex += 1;
        setText(current.slice(0, charIndex));
        if (charIndex >= current.length) {
          deleting = true;
          schedule(step, 2600); // hold the completed line
          return;
        }
        // Natural, slightly irregular typing cadence (34–72ms).
        schedule(step, 34 + Math.random() * 38);
        return;
      }

      // Deleting: 3 chars per tick for a snappier erase.
      charIndex = Math.max(0, charIndex - 3);
      setText(current.slice(0, charIndex));
      if (charIndex <= 0) {
        deleting = false;
        promptIndex = (promptIndex + 1) % prompts.length;
        schedule(step, 220);
        return;
      }
      schedule(step, 14);
    };

    schedule(step, 600);

    return () => {
      cancelled = true;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [prompts, reduced]);

  return text;
}
