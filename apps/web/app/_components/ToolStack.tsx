'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { motion as tokens } from '@diamotion/design';
import { Logo } from '@diamotion/design/react';

/** Editing tools drawn as overlapping app icons, fanned around the Diamotion mark. */
const ICONS = {
  trim: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12',
  text: 'M5 7V5h14v2M12 5v14M9 19h6',
  effects: 'm12 3 2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7Z',
  audio: 'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
};

const tile =
  'relative flex shrink-0 items-center justify-center rounded-[28%] border border-[var(--tile-edge)] bg-linear-to-b from-[var(--tile-from)] to-[var(--tile-to)] shadow-[var(--tile-shadow)]';

// Where each card rests. `from` is the way back to the centre, in the card's own widths.
const CARDS = {
  trim: { from: '200%', y: 16, rotate: -16, order: 1, place: '' },
  text: { from: '100%', y: 0, rotate: -8, order: 0, place: 'z-10 -ms-2' },
  effects: { from: '-100%', y: 0, rotate: 8, order: 0, place: 'z-10 -me-2' },
  audio: { from: '-200%', y: 16, rotate: 16, order: 1, place: '' },
};

function Tool({ icon, open }: { icon: keyof typeof CARDS; open: boolean }) {
  const { from, y, rotate, order, place } = CARDS[icon];
  const closed = { x: from, y: 0, rotate: 0, scale: 0.8 };
  return (
    <motion.span
      className={`${tile} size-12 text-fg/70 sm:size-16 ${place}`}
      initial={{ ...closed, opacity: 0 }}
      animate={open ? { x: '0%', y, rotate, scale: 1, opacity: 1 } : { ...closed, opacity: 1 }}
      transition={{ ...tokens.spring, stiffness: 260, damping: 24, delay: open ? order * 0.06 : (1 - order) * 0.04 }}
    >
      <svg viewBox="0 0 24 24" className="size-6 sm:size-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d={ICONS[icon]} />
      </svg>
    </motion.span>
  );
}

/** The cards come out of the mark when the page opens, and tuck back in while the pointer is on it. */
export function ToolStack() {
  const reduce = useReducedMotion();
  const [tucked, setTucked] = useState(false);
  const open = !tucked;
  return (
    <div aria-hidden dir="ltr" className="flex items-center justify-center pb-2">
      <Tool icon="trim" open={open || !!reduce} />
      <Tool icon="text" open={open || !!reduce} />
      <motion.span
        className={`${tile} z-20 -mx-2 size-16 sm:size-24`}
        onHoverStart={() => setTucked(true)}
        onHoverEnd={() => setTucked(false)}
        whileHover={{ scale: 1.06 }}
        transition={tokens.spring}
      >
        <Logo size="lg" variant="tinted" />
      </motion.span>
      <Tool icon="effects" open={open || !!reduce} />
      <Tool icon="audio" open={open || !!reduce} />
    </div>
  );
}
