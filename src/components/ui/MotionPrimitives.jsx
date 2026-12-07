import React from 'react';
import { motion } from 'motion/react';
import { useShouldReduceMotion } from '@animate-ui/react/utils/motion';

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 20,
  duration = 0.72
}) {
  const reduce = useShouldReduceMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduce ? 0.01 : duration,
        delay: reduce ? 0 : delay,
        ease: EDITORIAL_EASE
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className = '',
  stagger = 0.09,
  delayChildren = 0.05
}) {
  const reduce = useShouldReduceMotion();

  return (
    <motion.div
      initial={reduce ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: reduce
            ? { staggerChildren: 0, delayChildren: 0 }
            : { staggerChildren: stagger, delayChildren }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '', y = 18 }) {
  const reduce = useShouldReduceMotion();

  return (
    <motion.div
      variants={{
        hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduce ? 0.01 : 0.65,
            ease: EDITORIAL_EASE
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
