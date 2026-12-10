import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// ── THE FRONT DOOR STOPS WEARING SOMEBODY ELSE'S PICTURES ─────────────────────
// Brian, 10 December: "old icons at bottom of page and middle bro… not coolasfuck
// connected and us bro". He was looking at one screen carrying eleven borrowed pictures —
// a page emoji, a paw, two globes, a building, a radio, a lightning bolt, a signal bar, a
// graduation cap and a pair of waves — on a site whose own hand is three taps away.
//
// This file's own rule, written on 24 November and kept in subjectMarkPaths.js, is "draw
// the idea, never the object": a spade says gardening, and a spade is exactly what looks
// like clip art in fifty years. A globe, a radio and a lightning bolt break that rule nine
// times on one screen, which is why the page felt like a product directory bolted onto the
// record instead of part of it.
//
// So the pictures are gone rather than replaced. There is no honest mark for "a scary
// letter" or "tinnitus" in a set drawn for water, heat and fisheries, and drawing seven new
// ones at two in the morning is how clip art happens. The name, the question and one red
// door carry the tile — which is what the record does everywhere it has nothing true to draw.

// ── NOTHING HERE IS PRICED ───────────────────────────────────────────────────
// Every badge on this page said a price or "free to try". Brian, 3 December: free
// forever, end of story. So the badge is the same word on all of them, and the one
// tile that used to sell a subscription now says what it does.
// ── ONE LINE EACH ──────────────────────────────────────────────────────────────
// These were two and three sentences of shop copy apiece — "paste, type, snap a photo or
// upload a file", "real environmental action, rewarded" — which is the voice of a page
// selling something, on a page that sells nothing. Brian's word for it was "wordy", and
// the cure is subtraction: the question is the hook, one line says what it does, the
// product page carries the rest.
const HERO_THREE = [
  {
    id: 'sorted',
    name: 'SORTED',
    headline: 'Got a scary letter?',
    desc: 'Paste it, type it, or photograph it. Plain English back in seconds, in any language.',
    // The tile pointed at the name the product had before it was renamed, so the most
    // important link on the front page went through a redirect to arrive at itself.
    url: 'Sorted',
  },
  {
    id: 'petsounds',
    name: 'PETSOUNDS51',
    headline: 'Anxious pet?',
    desc: 'Sound for dogs, cats and horses, built on published research. No signup.',
    url: 'PetSounds51',
  },
  {
    id: 'cleanup',
    name: 'LITTER PICKS',
    headline: 'Pick up litter. Earn tokens.',
    desc: 'Photograph the cleanup. AI checks it. Earn P51. No account.',
    url: 'NewCleanup',
  },
];

const OTHER_TOOLS = [
  { id: 'ctrl51', name: 'CTRL51', tag: 'Procurement fraud?', desc: 'Catches price gouging in council contracts before it is paid.', note: 'Free for public bodies', url: 'CTRL51' },
  { id: 'cb51', name: 'CB51', tag: 'Managing artists?', desc: 'Scheduling, contracts, band votes. Avoid the noise.', note: 'Free', url: 'CB51' },
  { id: 'buzzstop', name: 'BUZZSTOP', tag: 'Got tinnitus?', desc: 'Masks and cancels it in the browser.', note: 'Free', url: 'BuzzStop' },
  { id: 'freqs', name: 'FREQUENCIES', tag: 'Pain, sleep, recovery?', desc: 'Every source linked. You decide.', note: 'Free', url: 'FrequencyChamber' },
  { id: 'trackt', name: 'TRACKT', tag: 'Tracking assets?', desc: 'Ask where a thing is, in plain words.', note: 'In dev', url: 'Trackt' },
  { id: 'prof51', name: 'PROF51', tag: 'Still in education?', desc: 'Timetables, outlines, budget.', note: 'Free', url: 'Prof51' },
  { id: 'buzztrip', name: 'BUZZTRIP', tag: 'Anxiety, sleep, withdrawal?', desc: 'Vagal reset through sound. No signup.', note: 'Free', url: 'BuzzTrip' },
];

const HeroTile = ({ product, index }) => {
  const { name, headline, desc, url } = product;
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
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-black font-mono text-xs tracking-widest text-[#b3261e]">{name}</p>
          <span className="text-[10px] font-mono font-black border border-[#1e3a2b]/50 text-[#1e3a2b] px-2 py-0.5">FREE</span>
        </div>
        {/* The question is the hook, so it is the biggest thing in the tile — the name
            above it is a label and stays small. */}
        <h3 className="text-[#1a1612] font-black text-xl leading-[1.1]">{headline}</h3>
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
  const { name, tag, desc, note, url } = tool;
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
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[#1a1612] font-black font-mono text-xs">{name}</p>
          <span className="text-[9px] font-mono font-bold border border-[#1a1612]/30 text-[#1a1612] px-1.5 py-0.5 text-right">{note}</span>
        </div>
        <p className="text-[#1a1612] font-bold text-sm leading-tight">{tag}</p>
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