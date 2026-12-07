import React, { useEffect, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import {
  useMotionTokens,
  useShouldReduceMotion,
  useTempoTransition
} from '@animate-ui/react/utils/motion';

export default function LiquidGlassCard({
  children,
  className = '',
  variant = 'surface',
  interactive = true,
  onClick,
  as = 'div',
  style
}) {
  const reduce = useShouldReduceMotion();
  const { spring, scale } = useMotionTokens();
  const hoverTransition = { type: 'spring', stiffness: 260, damping: 26 };
  const pressTransition = useTempoTransition(spring.press);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mql = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  const darkSheen = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.10), rgba(255, 205, 0, 0.05) 45%, transparent 72%)`;
  const surfaceSheen = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.26), rgba(24, 154, 88, 0.05) 48%, rgba(255, 205, 0, 0.03) 70%, transparent 80%)`;
  const frostedSheen = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.30), rgba(30, 157, 92, 0.08) 48%, transparent 76%)`;

  const handlePointerMove = (e) => {
    if (!canHover || reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handlePointerLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  const variantClasses = {
    surface: 'liquid-glass-surface',
    hero: 'liquid-glass-hero',
    frosted: 'liquid-glass-frosted',
    smoked: 'liquid-glass-smoked',
    dark: 'liquid-glass-dark'
  };
  const surfaceClass = variantClasses[variant] || 'liquid-glass-surface';
  const isDarkVariant = variant === 'smoked' || variant === 'dark';
  const sheenBackground = isDarkVariant
    ? darkSheen
    : variant === 'surface'
      ? surfaceSheen
      : frostedSheen;

  const MotionTag = as === 'button' ? motion.button : motion.div;

  return (
    <MotionTag
      type={as === 'button' ? 'button' : undefined}
      onClick={onClick}
      onMouseMove={interactive ? handlePointerMove : undefined}
      onMouseLeave={interactive ? handlePointerLeave : undefined}
      initial={interactive ? { transform: 'translateY(0px) scale(1)' } : undefined}
      whileHover={
        interactive && canHover && !reduce
          ? {
              transform: 'translateY(-4px) scale(1)',
              transition: hoverTransition
            }
          : undefined
      }
      whileTap={
        interactive && !reduce
          ? {
              transform: `translateY(0px) scale(${scale.choice})`,
              transition: pressTransition
            }
          : undefined
      }
      style={style}
      className={`group relative overflow-hidden rounded-[22px] transition-[border-color,box-shadow] duration-300 ${surfaceClass} ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent ${
          isDarkVariant ? 'via-white/40' : 'via-white/95'
        } to-transparent`}
      />

      {interactive && canHover && !reduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBackground }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </MotionTag>
  );
}
