'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type LottieProps = {
  /** JSON file in `public/`, e.g. "/lottie/search-empty.json". */
  src: string;
  /** Must set the size, so nothing jumps when the file arrives. */
  className: string;
};

/** Looping picture. Decoration only, so the text beside it has to say everything. */
function Lottie({ src, className }: LottieProps) {
  const boxRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let animation: { destroy: () => void } | undefined;
    let unmounted = false;
    // Loaded on demand: most visits never show one. The light build has no expressions, so no eval.
    import('lottie-web/build/player/lottie_light')
      .then(({ default: lottie }) => {
        if (unmounted || !boxRef.current) return;
        const moving = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        animation = lottie.loadAnimation({
          container: boxRef.current,
          path: src,
          loop: moving,
          autoplay: moving,
        });
      })
      .catch(() => {
        // Offline: the space stays empty.
      });
    return () => {
      unmounted = true;
      animation?.destroy();
    };
  }, [src]);

  return <span ref={boxRef} aria-hidden className={cn('block', className)} />;
}

export { Lottie, type LottieProps };
