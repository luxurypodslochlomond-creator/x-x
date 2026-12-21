import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

// The one paragraph that used to say "some things cost money" now says the opposite,
// because the opposite is true as of 3 December. A page that still hedged would be
// the first dishonest sentence on the site.
export default function WelcomeHonest() {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="bg-[#efe7d6] border border-[#1a1612]/15 p-8 max-w-2xl mx-auto"
    >
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between text-left">
        <h2 className="text-base font-black font-mono text-[#1a1612]">THE HONEST BIT</h2>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown className="w-5 h-5 text-[#6b6258]" />
        </motion.div>
      </button>

      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >
        <div className="pt-6 space-y-4 text-sm text-[#6b6258] leading-relaxed">
          <p>We're two people on a hill in Scotland building tools we actually needed. Started with healing frequencies, ended up accidentally building a record of what is happening to the planet. That's the honest version.</p>
          <p>Everything here is free — no subscription, no paywall, no upsell, no investor to answer to. Nothing is sold, and nothing is kept back behind a price to make the free part look generous.</p>
          <p>We use AI — but not to hook you, harvest your data, or keep you dependent. Most of what's here works without an account, without your data, and offline.</p>
          <p>We won't claim frequencies cure anything. What the research shows — masking tinnitus, supporting relaxation, matching known psychoacoustic patterns — we link every source. You decide.</p>
          <p>AI51 is not a therapist or doctor. It's just genuinely good to talk to and won't bullshit you or try to keep you hooked.</p>
          {/* Brian, 5 December: "small outfit in Scotland — can we change to MADE IN SCOTLAND
              FROM PHOTONS". It is the truer line and the better one: two people, a hill, and
              nothing but light coming in. It also stops the sentence sounding like a company
              apologising for its size. */}
          <p className="text-[#1a1612] font-bold font-mono">MADE IN SCOTLAND FROM PHOTONS · zero extraction ♾️</p>
          <div className="flex gap-3 pt-2 flex-wrap">
            {/* ── THE PAPER BRIAN KEPT LOSING ─────────────────────────────────────────
                Brian, 21 December: "we created litter picking… 1kg of litter… we started a
                whitepaper and I can't find it." It was never missing. The door on it said
                "Technical Whitepaper" in small print at the foot of an open panel, which is
                the name of the thing rather than a description of what is inside it — so the
                one man who wrote it could not find it, and the one reader he wanted to send
                it to had nothing to go on. The label is now the paper's own claim, and the
                address /proof opens it too. */}
            <Link to={createPageUrl('Whitepaper')} className="text-[#b3261e] hover:text-[#1a1612] font-mono text-xs underline">Proof of Impact — 1kg of litter, one receipt</Link>
            <Link to="/ClimateMethod" className="text-[#b3261e] hover:text-[#1a1612] font-mono text-xs underline">How the record is made</Link>
            <Link to={createPageUrl('Terms')} className="text-[#b3261e] hover:text-[#1a1612] font-mono text-xs underline">Terms</Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}