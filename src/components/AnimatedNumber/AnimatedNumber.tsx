import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { MOTION_EASING, supportsScrollObserver } from '@/components/animations';

const AnimatedNumber = ({ number }: { number: string }) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const shouldDisableMotion = prefersReducedMotion || !supportsScrollObserver();
  const target = Number.parseInt(number, 10);
  const suffix = number.slice(String(target).length);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasEntered, setHasEntered] = useState(shouldDisableMotion);
  const count = useMotionValue(shouldDisableMotion ? target : 0);
  const display = useTransform(count, (value) => `${Math.round(value)}${suffix}`);

  useEffect(() => {
    if (shouldDisableMotion || hasEntered) return;
    const node = ref.current;
    if (!node || !supportsScrollObserver()) {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasEntered, shouldDisableMotion]);

  useEffect(() => {
    if (shouldDisableMotion) {
      count.set(target);
      return;
    }
    if (!hasEntered) return;

    const controls = animate(count, target, {
      duration: 1.4,
      ease: MOTION_EASING.out,
    });
    return () => controls.stop();
  }, [count, hasEntered, shouldDisableMotion, target]);

  return (
    <>
      <span className="sr-only">{number}</span>
      <motion.span ref={ref} aria-hidden="true">{display}</motion.span>
    </>
  );
};

export default AnimatedNumber;
