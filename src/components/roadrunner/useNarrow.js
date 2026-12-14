import { useEffect, useState } from 'react';

// The book is read on a phone in a lay-by far more than it is read at a desk,
// so the layout asks the screen how wide it actually is rather than assuming.
export default function useNarrow(maxWidth = 760) {
  const query = `(max-width: ${maxWidth}px)`;
  const [narrow, setNarrow] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);

  return narrow;
}