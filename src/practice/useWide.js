import { useEffect, useState } from 'react';

// True on a computer-width screen (Tailwind `sm`, 640px), for the few choices CSS
// can't make: boxed answers side by side, and labelled tools in the session bar.
const QUERY = '(min-width: 640px)';
const matches = () => typeof window !== 'undefined' && Boolean(window.matchMedia?.(QUERY).matches);

export default function useWide() {
  const [wide, setWide] = useState(matches);
  useEffect(() => {
    const media = window.matchMedia?.(QUERY);
    if (!media) return undefined;
    const onChange = () => setWide(media.matches);
    media.addEventListener?.('change', onChange);
    return () => media.removeEventListener?.('change', onChange);
  }, []);
  return wide;
}
