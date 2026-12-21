import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export const viewport = { once: true, amount: 0.2 } as const;

export function Reveal({
  children,
  delay = 0,
  className,
  scale = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  scale?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32, ...(scale ? { scale: 0.95 } : {}) }}
      whileInView={{ opacity: 1, y: 0, ...(scale ? { scale: 1 } : {}) }}
      viewport={viewport}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Reveal>
      <h2
        className={`font-display uppercase leading-[0.95] tracking-tight ${className}`}
      >
        {children}
      </h2>
    </Reveal>
  );
}
