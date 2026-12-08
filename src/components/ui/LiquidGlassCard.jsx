import React, { useSyncExternalStore } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import {
  useMotionTokens,
  useShouldReduceMotion,
  useTempoTransition
} from '@animate-ui/react/utils/motion';

const HOVER_MEDIA_QUERY = '(hover: hover) and (pointer: fine)';

function subscribeCanHover(callback) {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => {};
  }
  const mql = window.matchMedia(HOVER_MEDIA_QUERY);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getCanHoverSnapshot() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia(HOVER_MEDIA_QUERY).matches;
}

function useCanHoverDevice() {
  return useSyncExternalStore(subscribeCanHover, getCanHoverSnapshot, () => false);
}

const VARIANT_CLASSES = {
  surface: 'liquid-glass-surface',
  hero: 'liquid-glass-hero',
  frosted: 'liquid-glass-frosted',
  smoked: 'liquid-glass-smoked',
  dark: 'liquid-glass-dark'
};

function InteractiveDesktopGlassCard({
  children,
  className,
  variant,
  onClick,
  as,
  style,
  surfaceClass,
  isDarkVariant
}) {
  const { spring, scale } = useMotionTokens();
  const hoverTransition = { type: 'spring', stiffness: 260, damping: 26 };
  const pressTransition = useTempoTransition(spring.press);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const darkSheen = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.10), rgba(255, 205, 0, 0.05) 45%, transparent 72%)`;
  const surfaceSheen = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.26), rgba(24, 154, 88, 0.05) 48%, rgba(255, 205, 0, 0.03) 70%, transparent 80%)`;
  const frostedSheen = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.30), rgba(30, 157, 92, 0.08) 48%, transparent 76%)`;

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handlePointerLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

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
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      initial={{ transform: 'translateY(0px) scale(1)' }}
      whileHover={{
        transform: 'translateY(-4px) scale(1)',
        transition: hoverTransition
      }}
      whileTap={{
        transform: `translateY(0px) scale(${scale.choice})`,
        transition: pressTransition
      }}
      style={style}
      className={`group relative overflow-hidden rounded-[22px] transition-[border-color,box-shadow] duration-300 ${surfaceClass} ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent ${
          isDarkVariant ? 'via-white/40' : 'via-white/95'
        } to-transparent`}
      />

      <motion.div
        aria-hidden="true"
        style={{ background: sheenBackground }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-10 h-full">{children}</div>
    </MotionTag>
  );
}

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
  const canHover = useCanHoverDevice();

  const surfaceClass = VARIANT_CLASSES[variant] || 'liquid-glass-surface';
  const isDarkVariant = variant === 'smoked' || variant === 'dark';

  if (interactive && canHover && !reduce) {
    return (
      <InteractiveDesktopGlassCard
        className={className}
        variant={variant}
        onClick={onClick}
        as={as}
        style={style}
        surfaceClass={surfaceClass}
        isDarkVariant={isDarkVariant}
      >
        {children}
      </InteractiveDesktopGlassCard>
    );
  }

  const StaticTag = as === 'button' ? 'button' : 'div';
  const touchFeedbackClass = interactive
    ? 'active:scale-[0.985] transition-[transform,border-color,box-shadow] duration-150'
    : 'transition-[border-color,box-shadow] duration-300';

  return (
    <StaticTag
      type={as === 'button' ? 'button' : undefined}
      onClick={onClick}
      style={style}
      className={`group relative overflow-hidden rounded-[22px] ${touchFeedbackClass} ${surfaceClass} ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent ${
          isDarkVariant ? 'via-white/40' : 'via-white/95'
        } to-transparent`}
      />

      <div className="relative z-10 h-full">{children}</div>
    </StaticTag>
  );
}
