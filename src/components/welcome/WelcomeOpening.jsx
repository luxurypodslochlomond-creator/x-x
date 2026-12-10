import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';

// ── THE FRONT DOOR SAYS WHAT THE PLACE IS ────────────────────────────────────
// Brian, 3 December: "you sure someone landing on us for first time knows the score?"
// They were not. The page introduced seven products and never once said that the
// record exists, or that nothing here is sold. A stranger met a shopfront with no
// sign over it. This is the sign: what we are, what it costs (nothing), and the
// two doors — the record, and the tools.
const PROMISES = [
  'Free forever. No subscription, no upsell, no account needed.',
  'No ads, no ranking, no data sold. Not now, not later.',
  'Every entry carries its source. The gaps are printed, not hidden.',
];

export default function WelcomeOpening() {
  return (
    <motion.header
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative max-w-3xl mx-auto"
    >
      {/* O Superman — the pilot's voice, cold in the corner */}
      <div
        className="flex items-center gap-1.5 mb-5"
        style={{ animation: 'twcc-flicker 7s linear 2s infinite' }}
      >
        <span className="w-1 h-1 rounded-full bg-[#b3261e] animate-pulse" />
        <span className="text-[7px] font-black font-mono uppercase tracking-[0.25em] text-[#1a1612]/40">
          O Superman · O Superman
        </span>
      </div>

      <p className="font-mono text-[9px] font-black tracking-[0.22em] text-[#b3261e] mb-4 leading-relaxed">
        A SMALL OUTFIT ON A HILL IN SCOTLAND
        <br />
        <span className="text-[#1a1612]/45">NO INVESTORS · NO SUBSCRIPTIONS · NO EXTRACTION</span>
      </p>

      <h1 className="text-6xl sm:text-7xl font-black leading-[0.85] tracking-tight text-[#1a1612]">
        UF<span className="text-[#b3261e]">51</span>
      </h1>

      <div className="font-mono font-black tracking-[0.3em] text-[12px] text-record-mark mt-3">
        x = x
      </div>

      <p className="welcome-say mt-6 text-2xl sm:text-3xl font-black leading-[1.15] text-[#1a1612]">
        Free tools for real problems.
        <br />
        <span className="text-[#b3261e]">And a public record of what is happening to the planet</span>{' '}
        that anyone can check without trusting us.
      </p>

      <div className="mt-7 border-y border-[#1a1612]/15 divide-y divide-[#1a1612]/10">
        {PROMISES.map((line) => (
          <p key={line} className="py-3 text-sm font-bold text-[#1a1612] flex gap-3">
            <span className="font-mono text-[#b3261e] flex-shrink-0">—</span>
            <span>{line}</span>
          </p>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 pt-7">
        <Link to="/TogetherChangeClimate">
          <motion.span
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 bg-[#b3261e] text-[#f4efe4] font-black px-6 py-3 text-sm tracking-wide"
          >
            Open the record
            <ArrowRight className="w-4 h-4" />
          </motion.span>
        </Link>
        <a href="#tools">
          <motion.span
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 border-2 border-[#1a1612] text-[#1a1612] font-black px-6 py-3 text-sm tracking-wide"
          >
            The tools
            <ArrowDown className="w-4 h-4" />
          </motion.span>
        </a>
      </div>

      <p className="mt-4 font-mono text-[10px] text-[#6b6258] tracking-wide">
        Free to read. No account. Nothing here is for sale.
      </p>
    </motion.header>
  );
}