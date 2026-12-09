'use client';

import { memo, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
export type SectionTheme = 'hero' | 'light' | 'frost' | 'dark' | 'mesh' | 'ink';

const themeShell: Record<SectionTheme, string> = {
  hero: 'theme-hero min-h-screen flex items-center',
  light: 'theme-light',
  frost: 'theme-frost',
  dark: 'theme-dark',
  mesh: 'theme-mesh',
  ink: 'theme-ink',
};

/* ─── Per-section animated backgrounds (Google Cloud / Apple style) ─── */
export const PremiumSectionBackground = memo(({ theme }: { theme: SectionTheme }) => {
  if (theme === 'hero') return <PremiumHeroBackground />;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      <div className="absolute inset-0 bg-[#0c0c0e]" />
      <div className="absolute inset-0 elegant-grid" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </div>
  );
});
PremiumSectionBackground.displayName = 'PremiumSectionBackground';

export const PremiumHeroBackground = memo(() => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
    <div className="absolute inset-0 theme-hero-gradient" />
    <div className="absolute inset-0 elegant-grid" />
    <div className="elegant-frame" />
  </div>
));
PremiumHeroBackground.displayName = 'PremiumHeroBackground';

/* ─── Section wrapper — consistent spacing + themed backgrounds ─── */
export const SectionShell = memo(({
  id,
  theme = 'light',
  children,
  className = '',
  noPadding = false,
}: {
  id?: string;
  theme?: SectionTheme;
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
}) => (
  <section
    id={id}
    className={`relative overflow-hidden ${noPadding ? '' : 'py-24 md:py-32'} ${themeShell[theme]} ${className}`}
  >
    <PremiumSectionBackground theme={theme} />
    <div className={`container mx-auto px-6 relative z-10 max-w-6xl ${theme === 'hero' ? 'w-full py-12 sm:py-16 md:py-24' : ''}`}>
      {children}
    </div>
  </section>
));
SectionShell.displayName = 'SectionShell';

/* ─── Unified section header ─── */
export const SectionHeader = memo(({
  eyebrow,
  title,
  subtitle,
  light = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    viewport={{ once: true, margin: '-60px' }}
    className="text-center mb-14 md:mb-20"
  >
    {eyebrow && <p className="premium-eyebrow mb-4">{eyebrow}</p>}
    <h2 className={`premium-display ${light ? 'text-[#f4f1ea]' : 'text-[#1d1d1f]'}`}>{title}</h2>
    <div className="pro-section-rule" />
    {subtitle && (
      <p className={`premium-subdisplay max-w-2xl mx-auto mt-5 ${light ? 'text-gray-400' : 'text-[#86868b]'}`}>
        {subtitle}
      </p>
    )}
  </motion.div>
));
SectionHeader.displayName = 'SectionHeader';

/* ─── Premium CTA buttons ─── */
export const PremiumButton = memo(({
  href,
  children,
  variant = 'primary',
  light = false,
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  light?: boolean;
}) => (
  <motion.a
    href={href}
    className={
      variant === 'primary'
        ? 'premium-btn-primary'
        : light
          ? 'premium-btn-secondary-light'
          : 'premium-btn-secondary'
    }
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.97 }}
  >
    {children}
  </motion.a>
));
PremiumButton.displayName = 'PremiumButton';

export const CompanyStrip = memo(() => (
  <div className="company-strip justify-center lg:justify-start">
    <span className="company-strip-label">Experience at</span>
    {[
      { src: '/logos/gdit-logo.png', alt: 'GDIT' },
      { src: '/logos/scale-ai-logo.png', alt: 'Scale AI' },
      { src: '/logos/american-express-logo.svg', alt: 'American Express' },
    ].map((logo) => (
      <Image
        key={logo.alt}
        src={logo.src}
        alt={logo.alt}
        width={120}
        height={32}
        className="company-strip-logo"
      />
    ))}
  </div>
));
CompanyStrip.displayName = 'CompanyStrip';