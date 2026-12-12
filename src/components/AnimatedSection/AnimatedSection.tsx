import { ReactNode } from 'react';
import { Reveal, StaggerContainer } from '@/components/animations';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  stagger?: boolean;
  threshold?: number;
}

/**
 * Scroll-triggered section wrapper backed by the centralized Velnix motion system.
 */
export const AnimatedSection = ({
  children,
  className = '',
  id,
  delay = 0,
  stagger = false,
  threshold = 0.1,
}: AnimatedSectionProps) => {
  if (stagger) {
    return (
      <StaggerContainer
        id={id}
        className={className}
        delayChildren={delay}
        amount={threshold}
      >
        {children}
      </StaggerContainer>
    );
  }

  return (
    <Reveal
      id={id}
      className={className}
      direction="up"
      delay={delay}
      amount={threshold}
    >
      {children}
    </Reveal>
  );
};
