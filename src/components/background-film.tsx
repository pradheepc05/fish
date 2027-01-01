import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { FILM } from '@/data/content';

const FADE = 0.9;

/* two copies of the same film: one plays while the other waits to fade in for a seamless loop */
export default function BackgroundFilm() {
  const filmARef = useRef<HTMLVideoElement>(null);
  const filmBRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const a = filmARef.current;
    const b = filmBRef.current;
    if (!a || !b) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vids = [a, b];
    let cur = 0;
    let fading = false;
    let dead = false;
    let raf = 0;

    const start = () => {
      const v = vids[cur];
      v.play()
        .then(() => {
          if (dead) return;
          v.classList.add('on');
          if (!reduce) {
            gsap.fromTo(
              v,
              { opacity: 0 },
              { opacity: 1, duration: 1.1, ease: 'power2.out', clearProps: 'opacity' },
            );
          }
        })
        .catch(() => {});
    };

    const onCanPlay = () => start();
    if (a.readyState >= 3) start();
    else a.addEventListener('canplay', onCanPlay);

    const tick = () => {
      const v = vids[cur];
      if (!dead && v.duration && !fading && v.duration - v.currentTime < FADE) {
        fading = true;
        const next = vids[1 - cur];
        next.currentTime = 0;
        next
          .play()
          .then(() => {
            if (dead) return;
            v.style.zIndex = '-4';
            gsap.fromTo(
              next,
              { opacity: 0 },
              {
                opacity: 1,
                duration: FADE,
                ease: 'none',
                onComplete: () => {
                  next.classList.add('on');
                  next.style.opacity = '';
                  v.style.zIndex = '';
                  v.classList.remove('on');
                  v.pause();
                  cur = 1 - cur;
                  fading = false;
                },
              },
            );
          })
          .catch(() => {
            v.currentTime = 0;
            v.play().catch(() => {});
            fading = false;
          });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onVisibility = () => {
      const v = vids[cur];
      if (document.hidden) v.pause();
      else v.play().catch(() => {});
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      a.removeEventListener('canplay', onCanPlay);
      document.removeEventListener('visibilitychange', onVisibility);
      vids.forEach((v) => {
        gsap.killTweensOf(v);
        v.pause();
        v.currentTime = 0;
        v.classList.remove('on');
        v.style.opacity = '';
        v.style.zIndex = '';
      });
    };
  }, []);

  return (
    <>
      <div className="poster" aria-hidden="true" />
      <video ref={filmARef} id="filmA" src={FILM.src} muted playsInline preload="auto" aria-hidden="true" />
      <video ref={filmBRef} id="filmB" src={FILM.src} muted playsInline preload="auto" aria-hidden="true" />
    </>
  );
}
