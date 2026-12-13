import { AnimatedCounter } from '@/components/animations';

const AnimatedNumber = ({
  number,
  delay = 0,
  duration = 1.35,
  className = '',
}: {
  number: string;
  delay?: number;
  duration?: number;
  className?: string;
}) => {
  return (
    <AnimatedCounter
      value={number}
      delay={delay}
      duration={duration}
      className={className}
    />
  );
};

export default AnimatedNumber;
