'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';

export const PortraitStage = memo(({
  src,
  alt,
  onError,
}: {
  src: string;
  alt: string;
  onError: () => void;
}) => (
  <div className="apple-stage">
    <div className="apple-stage-glow" aria-hidden />
    <div className="apple-stage-ring" aria-hidden />
    <img
      src={src}
      alt={alt}
      width={640}
      height={640}
      className="apple-stage-photo"
      onError={onError}
      loading="eager"
    />
  </div>
));
PortraitStage.displayName = 'PortraitStage';

const SignalMark = () => (
  <svg className="apple-mark" viewBox="0 0 640 300" fill="none" aria-hidden>
    <defs>
      <linearGradient id="signalRibbon" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#ffe3b8" />
        <stop offset="42%" stopColor="#ff7a3c" />
        <stop offset="100%" stopColor="#ff2d55" />
      </linearGradient>
      <filter id="signalGlow" x="-15%" y="-50%" width="130%" height="200%">
        <feGaussianBlur stdDeviation="10" />
      </filter>
    </defs>
    <path
      d="M-20 255 C 90 255, 150 150, 230 132 S 370 28, 440 72 S 560 220, 680 64"
      stroke="url(#signalRibbon)"
      strokeWidth="34"
      strokeLinecap="round"
      filter="url(#signalGlow)"
      opacity="0.9"
    />
    <path
      d="M-20 255 C 90 255, 150 150, 230 132 S 370 28, 440 72 S 560 220, 680 64"
      stroke="url(#signalRibbon)"
      strokeWidth="12"
      strokeLinecap="round"
    />
    <circle cx="440" cy="72" r="9" fill="#ffffff" />
  </svg>
);

const OrbitMark = () => (
  <svg className="apple-mark apple-mark-orbit" viewBox="0 0 320 320" fill="none" aria-hidden>
    <circle cx="160" cy="160" r="126" stroke="rgba(255,255,255,0.22)" strokeWidth="12" />
    <circle cx="160" cy="160" r="82" stroke="#ffb086" strokeWidth="16" />
    <path
      d="M160 22 A138 138 0 0 1 292 198"
      stroke="#ff4d2e"
      strokeWidth="20"
      strokeLinecap="round"
    />
    <circle cx="160" cy="160" r="22" fill="#ff7a3c" />
    <circle cx="160" cy="160" r="8" fill="#ffffff" />
  </svg>
);

export const StudioMosaic = memo(() => (
  <section className="apple-mosaic" aria-label="Selected work">
    <div className="apple-mosaic-grid">
      <motion.article
        className="apple-tile apple-tile-dark"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <p className="apple-kicker apple-kicker-light">Production</p>
          <h2 className="apple-tile-title">Models that ship.</h2>
          <p className="apple-tile-copy apple-tile-copy-light">
            From the first dataset to a system people rely on.
          </p>
        </div>
        <SignalMark />
      </motion.article>

      <motion.article
        className="apple-tile apple-tile-light"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <p className="apple-kicker apple-kicker-light">Practice</p>
          <h2 className="apple-tile-title">Measure. Train. Deploy.</h2>
        </div>
        <OrbitMark />
      </motion.article>
    </div>
  </section>
));
StudioMosaic.displayName = 'StudioMosaic';
