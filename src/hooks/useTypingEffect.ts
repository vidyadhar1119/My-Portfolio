import { useEffect, useRef } from 'react';

export function useTypingEffect(phrases: string[], elementId: string) {
  const stateRef = useRef({ phraseIndex: 0, charIndex: 0, isDeleting: false });

  useEffect(() => {
    const el = document.getElementById(elementId);
    if (!el) return;

    let timeoutId: ReturnType<typeof setTimeout>;

    function type() {
      const { phraseIndex, charIndex, isDeleting } = stateRef.current;
      const current = phrases[phraseIndex];

      if (isDeleting) {
        el!.textContent = current.substring(0, charIndex - 1);
        stateRef.current.charIndex -= 1;
      } else {
        el!.textContent = current.substring(0, charIndex + 1);
        stateRef.current.charIndex += 1;
      }

      let delay = isDeleting ? 60 : 100;

      if (!isDeleting && stateRef.current.charIndex > current.length) {
        delay = 1800;
        stateRef.current.isDeleting = true;
      } else if (isDeleting && stateRef.current.charIndex < 0) {
        stateRef.current.isDeleting = false;
        stateRef.current.phraseIndex = (phraseIndex + 1) % phrases.length;
        stateRef.current.charIndex = 0;
        delay = 400;
      }

      timeoutId = setTimeout(type, delay);
    }

    timeoutId = setTimeout(type, 500);
    return () => clearTimeout(timeoutId);
  }, [phrases, elementId]);
}
