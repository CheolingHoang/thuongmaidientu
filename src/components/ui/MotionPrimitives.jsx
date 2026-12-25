import React, { createContext, useContext } from 'react';
import { motion } from 'motion/react';
import { useShouldReduceMotion } from '@animate-ui/react/utils/motion';

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

export const PrintModeContext = createContext(false);

export function useIsPrinting() {
  return useContext(PrintModeContext);
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 20,
  duration = 0.72
}) {
  const reduce = useShouldReduceMotion();
  const isPrinting = useIsPrinting();
  const skip = reduce || isPrinting;

  return (
    <motion.div
      initial={skip ? false : { opacity: 0, y }}
      animate={skip ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{
        duration: skip ? 0 : duration,
        delay: skip ? 0 : delay,
        ease: EDITORIAL_EASE
      }}
      className={`min-w-0 print-force-visible ${className}`.trim()}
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
  const isPrinting = useIsPrinting();
  const skip = reduce || isPrinting;

  return (
    <motion.div
      initial={skip ? 'visible' : 'hidden'}
      animate={skip ? 'visible' : undefined}
      whileInView="visible"
      viewport={{ once: true, amount: 0.02 }}
      variants={{
        hidden: {},
        visible: {
          transition: skip
            ? { staggerChildren: 0, delayChildren: 0 }
            : { staggerChildren: stagger, delayChildren }
        }
      }}
      className={`print-force-visible ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '', y = 18 }) {
  const reduce = useShouldReduceMotion();
  const isPrinting = useIsPrinting();
  const skip = reduce || isPrinting;

  return (
    <motion.div
      variants={{
        hidden: skip ? { opacity: 1, y: 0 } : { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: skip ? 0 : 0.65,
            ease: EDITORIAL_EASE
          }
        }
      }}
      className={`print-force-visible ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}
