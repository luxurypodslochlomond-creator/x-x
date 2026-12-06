import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { COOLASFUCKWaves, COOLASFUCKSorted, COOLASFUCKPaw } from '@/components/shared/COOLASFUCKIcon';
import { Radio, Zap, Globe, GraduationCap, Signal, Building2, ArrowRight } from 'lucide-react';
import BuzzTripIcon from '@/components/buzztrip/BuzzTripIcon';

// ── NOTHING HERE IS PRICED ───────────────────────────────────────────────────
// Every badge on this page said a price or "free to try". Brian, 3 December: free
// forever, end of story. So the badge is the same word on all of them, and the one
// tile that used to sell a subscription now says what it does.
const HERO_THREE = [
  {
    id: 'sorted',
    name: 'SORTED',
    emoji: '📄',
    headline: 'Got a scary letter?',
    desc: 'Paste, type, snap a photo or upload a file — letters, contracts, legal docs, scam messages. Get plain English back instantly. What it means. What to do. Any language. You own your case vault.',
    // The tile pointed at the name the product had before it was renamed, so the most
    // important link on the front page went through a redirect to arrive at itself.
    url: 'Sorted',
    Icon: COOLASFUCKSorted,
  },
  {
    id: 'petsounds',
    name: 'PETSOUNDS51',
    emoji: '🐾',
    headline: 'Anxious pet?',
    desc: 'Sound therapy for dogs, cats and horses. Built on peer-reviewed psychoacoustic research. Separation anxiety protocol — no signup ever.',
    url: 'PetSounds51',
    Icon: COOLASFUCKPaw,
  },
  {
    id: 'cleanup',
    name: 'LITTER PICKS',
    emoji: '🌍',
    headline: 'Pick up litter. Earn tokens.',
    desc: 'Photograph your cleanup. AI verifies the litter. Earn P51 tokens. Kid-friendly. No account needed. Real environmental action, rewarded.',
    url: 'NewCleanup',
    Icon: Globe,
  },
];

const OTHER_TOOLS = [
  { id: 'ctrl51', name: 'CTRL51', tag: 'Procurement fraud?', desc: 'AI fraud detection for council procurement. Catches price gouging before it costs you.', note: 'Free for public bodies', Icon: Building2, url: 'CTRL51' },
  { id: 'cb51', name: 'CB51', tag: 'Managing artists?', desc: 'AI co-manager for touring musicians. Scheduling, contracts, band voting — avoid the noise.', note: 'Free', Icon: Radio, url: 'CB51' },
  { id: 'buzzstop', name: 'BUZZSTOP', tag: 'Got tinnitus?', desc: 'Three-layer AI frequency engine to mask and cancel tinnitus. Works in browser.', note: 'Free', Icon: Zap, url: 'BuzzStop' },
  { id: 'freqs', name: 'FREQUENCIES', tag: 'Pain, sleep, recovery?', desc: 'Healing frequencies for pain relief, sleep, wrist recovery. Every source linked.', note: 'Free', Icon: COOLASFUCKWaves, url: 'FrequencyChamber' },
  { id: 'trackt', name: 'TRACKT', tag: 'Tracking assets?', desc: 'AI RFID asset tracking for hospitals and logistics. Real-time. Natural language queries.', note: 'In dev', Icon: Signal, url: 'Trackt' },
  { id: 'prof51', name: 'PROF51', tag: 'Still in education?', desc: 'AI study co-manager for students. Timetables, essay outlines, budget tracker.', note: 'Free', Icon: GraduationCap, url: 'Prof51' },
  { id: 'buzztrip', name: 'BUZZTRIP', tag: 'Anxiety, sleep, withdrawal?', desc: 'Vagal nerve reset through sound. Anxiety, withdrawal, panic, poor sleep. No signup.', note: 'Free', Icon: BuzzTripIcon, url: 'BuzzTrip' },
];

const HeroTile = ({ product, index }) => {
  const { name, emoji, headline, desc, url, Icon } = product;
  return (
    <Link to={createPageUrl(url)}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.06 * index }}
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.98 }}
        className="group bg-[#efe7d6] border-2 border-[#1a1612]/15 hover:border-[#b3261e] p-6 cursor-pointer transition-all h-full flex flex-col gap-3"
      >
        <div className="flex items-center justify-between">
          <span className="text-3xl">{emoji}</span>
          <span className="text-[10px] font-mono font-black border border-[#1e3a2b]/50 text-[#1e3a2b] px-2 py-0.5">FREE</span>
        </div>
        <div>
          <p className="font-black font-mono text-xs tracking-widest mb-1 text-[#b3261e]">{name}</p>
          <h3 className="text-[#1a1612] font-bold text-lg leading-tight">{headline}</h3>
        </div>
        <p className="text-[#6b6258] text-sm leading-relaxed flex-1">{desc}</p>
        <div className="flex items-center gap-1 text-xs font-mono font-bold text-[#b3261e] group-hover:gap-2 transition-all">
          <span>OPEN</span>
          <ArrowRight className="w-3 h-3" />
        </div>
      </motion.div>
    </Link>
  );
};

const SmallTile = ({ tool, index }) => {
  const { name, tag, desc, note, Icon, url } = tool;
  return (
    <Link to={createPageUrl(url)}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.04 * index }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="group bg-[#efe7d6] border border-[#1a1612]/15 hover:border-[#1a1612]/40 p-4 cursor-pointer transition-all h-full flex flex-col gap-2"
      >
        <div className="flex items-center justify-between gap-2">
          <Icon className="w-5 h-5 text-[#1a1612] flex-shrink-0" />
          <span className="text-[9px] font-mono font-bold border border-[#1a1612]/30 text-[#1a1612] px-1.5 py-0.5 text-right">{note}</span>
        </div>
        <p className="text-[#1a1612] font-black font-mono text-xs">{name}</p>
        <p className="text-[#6b6258] text-[11px] font-mono">{tag}</p>
        <p className="text-[#6b6258] text-xs leading-relaxed flex-1">{desc}</p>
      </motion.div>
    </Link>
  );
};

export default function WelcomeTools() {
  return (
    <div id="tools" className="space-y-14 scroll-mt-6">
      <section className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="h-px bg-[#1a1612]/20 flex-1" />
          <p className="text-xs font-mono text-[#6b6258] tracking-widest">START HERE · ALL FREE</p>
          <div className="h-px bg-[#1a1612]/20 flex-1" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {HERO_THREE.map((product, i) => (
            <HeroTile key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="h-px bg-[#1a1612]/20 flex-1" />
          <p className="text-xs font-mono text-[#6b6258] tracking-widest">FREE EDUCATION · EVERY CHILD ON EARTH</p>
          <div className="h-px bg-[#1a1612]/20 flex-1" />
        </div>
        <Link to={createPageUrl('Learn51')}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            className="bg-[#efe7d6] border-2 border-[#1a1612]/15 hover:border-[#b3261e] p-6 cursor-pointer transition-all"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="text-5xl">🌍</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <p className="text-[#b3261e] font-black font-mono text-lg">LEARN51</p>
                  <span className="text-[9px] font-mono font-bold border border-[#1e3a2b]/40 text-[#1e3a2b] px-1.5 py-0.5">Free · Forever</span>
                </div>
                <p className="text-[#1a1612] text-sm font-bold mb-1">Free education for every child on Earth — no login, no data, no cost.</p>
                <p className="text-[#6b6258] text-xs leading-relaxed">Maths · Literacy · Life Skills · Mental Health · Real Rights · Works offline. Any device. Built with AI, owned by no one.</p>
              </div>
              <div className="flex items-center gap-1 text-[#b3261e] font-mono text-xs font-bold flex-shrink-0">
                <span>OPEN HUB</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </motion.div>
        </Link>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="h-px bg-[#1a1612]/20 flex-1" />
          <p className="text-xs font-mono text-[#6b6258] tracking-widest">MORE TOOLS</p>
          <div className="h-px bg-[#1a1612]/20 flex-1" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {OTHER_TOOLS.map((tool, i) => (
            <SmallTile key={tool.id} tool={tool} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}