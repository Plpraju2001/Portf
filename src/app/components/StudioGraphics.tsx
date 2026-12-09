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
  <svg className="apple-mark" viewBox="0 0 640 280" fill="none" aria-hidden>
    <path
      d="M20 230 C 90 230, 130 168, 190 142 S 300 48, 370 78 S 500 176, 620 46"
      stroke="white"
      strokeWidth="2.25"
      strokeLinecap="round"
    />
    <circle cx="370" cy="78" r="5" fill="white" />
  </svg>
);

const OrbitMark = () => (
  <svg className="apple-mark apple-mark-orbit" viewBox="0 0 320 320" fill="none" aria-hidden>
    <circle cx="160" cy="160" r="118" stroke="#1d1d1f" strokeWidth="1.25" opacity="0.35" />
    <circle cx="160" cy="160" r="86" stroke="#1d1d1f" strokeWidth="1.25" opacity="0.55" />
    <circle cx="160" cy="160" r="52" stroke="#1d1d1f" strokeWidth="1.25" />
    <path
      d="M160 42 A118 118 0 0 1 268 196"
      stroke="#1d1d1f"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <circle cx="160" cy="160" r="4" fill="#1d1d1f" />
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
          <p className="apple-kicker">Practice</p>
          <h2 className="apple-tile-title apple-tile-title-dark">Measure. Train. Deploy.</h2>
        </div>
        <OrbitMark />
      </motion.article>
    </div>
  </section>
));
StudioMosaic.displayName = 'StudioMosaic';
