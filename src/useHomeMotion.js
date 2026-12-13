import { useLayoutEffect, useRef } from 'react';
import { createScope, createTimeline, stagger, utils } from 'animejs';

export default function useHomeMotion() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const scope = createScope({
      root,
      mediaQueries: { reduced: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self.matches.reduced) return;

      // Delayed timeline children stay hidden until their first animated frame.
      utils.set([
        '.editorial-headline > span', '.editorial-note', '.editorial-card',
        '.editorial-footer',
      ].join(', '), { opacity: 0 });

      const enter = { opacity: [0, 1], y: [18, 0] };
      const hero = createTimeline({
        autoplay: false,
        defaults: { duration: 650, ease: 'outQuart' },
      })
        .add('.editorial-headline > span', {
          opacity: [0, 1], y: [24, 0], duration: 800, delay: stagger(100),
        }, 0)
        .add('.editorial-card', { opacity: [0, 1], duration: 850 }, 150)
        .add('.editorial-note', enter, 300)
        .add('.editorial-footer', enter, 450);

      // The intro keeps the app inert until its exit animation is finished.
      const introContainer = root.current.closest('[inert]');
      const introObserver = introContainer ? new MutationObserver(() => {
        if (introContainer.hasAttribute('inert')) return;
        introObserver.disconnect();
        hero.play();
      }) : null;
      if (introObserver) introObserver.observe(introContainer, { attributes: true, attributeFilter: ['inert'] });
      else hero.play();

      const finishOnFocus = () => hero.complete();
      const heroElement = root.current.querySelector('.story-hero');
      heroElement.addEventListener('focusin', finishOnFocus);

      return () => {
        introObserver?.disconnect();
        heroElement.removeEventListener('focusin', finishOnFocus);
      };
    });

    return () => scope.revert();
  }, []);

  return root;
}
