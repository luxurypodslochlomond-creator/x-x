import React from 'react';
import { motion } from 'framer-motion';
import { Waves, Leaf, TreePine, Sun, Recycle, Droplets } from 'lucide-react';

// ── THE PLANET NEEDS BUILDERS ───────────────────────────────────────────────────
// Brian, 5 December: "ZAPP needs more about challenge our planet facing bro… for kids…
// educational bro… safe… all ages". Every quick idea in ZAPP was a game, and a child who
// builds a cookie clicker learns nothing about the world he is going to inherit. These are
// the same instant-build cards, pointed at the six things the record itself keeps reporting
// on — and each one is a repair, not a fight.
//
// Three rules, the same three the rest of ZAPP keeps:
// 1. Nothing frightening. A child is told what is happening and what can be done about it,
//    in that order, and is never left in the dark with it.
// 2. One true fact, built into the thing they made, so the learning is the play rather
//    than a worksheet afterwards.
// 3. Kindness is the mechanic. Nobody wins at anybody else's expense, and nothing in these
//    builds can be lost.
const PLANET_IDEAS = [
  {
    label: 'CLEAN THE\nOCEAN',
    line: 'Rescue sea creatures from plastic',
    Icon: Waves,
    color: '#0ea5e9',
    idea: 'Build a gentle game where you rescue sea creatures from plastic. Show a bright rock pool with six friendly animals (a turtle, a fish, a crab, a seahorse, a starfish and a dolphin) and ten floating pieces of plastic. The player taps plastic to clear it — each piece disappears with a soft plop and a counter rises. Never show a hurt animal; show the rescue. When the water is clear the animals swim happily and a card appears with one real fact: "A rubbish truck of plastic enters the sea every minute." Warm, encouraging, no timer and no losing.',
  },
  {
    label: 'BRING BACK\nTHE BEES',
    line: 'Plant a garden that buzzes',
    Icon: Leaf,
    color: '#22c55e',
    idea: 'Build a garden game where you plant wildflowers to bring the bees back. Show a 3x3 garden grid. Tap a square to plant a flower and choose from four bright colours. Each flower attracts a bee that flies in and buzzes using the Web Audio API. A bee counter rises at the top. Fill all nine squares and the whole garden hums. Show one real fact per level: "Bees help pollinate about a third of the food we eat." Gentle, cheerful, nothing can be lost.',
  },
  {
    label: 'COOL THE\nSTREET',
    line: 'Plant trees, drop the heat',
    Icon: TreePine,
    color: '#16a34a',
    idea: 'Build a city-cooling game. Show a street of eight grey houses with a big temperature meter at the top reading 34 degrees. The player taps the gaps between houses to plant trees. Each tree drops the meter by a degree, turns the street greener and adds birdsong. At 24 degrees the street is green, the birds come back and a happy chime plays. One real fact per tree: "A big tree can cool the air around it by up to five degrees." Kind, simple, no way to fail.',
  },
  {
    label: 'POWER THE\nTOWN',
    line: 'Sun, wind, water — no smoke',
    Icon: Sun,
    color: '#f59e0b',
    idea: 'Build a town where the player chooses where the power comes from. Three big friendly buttons: Sun, Wind and Water. Each adds a power source to the scene — spinning turbines, a solar roof, a water wheel — and the town lights come on and stay on. A sky meter shows clean air getting clearer with each clean choice. If the player picks the smoky option, the sky greys and a kind helper character suggests trying the sun instead — never a telling-off. Teach one fact: "Sun and wind make electricity without any smoke at all."',
  },
  {
    label: 'SORT IT\nOUT',
    line: 'Recycling, one tap at a time',
    Icon: Recycle,
    color: '#a3e635',
    idea: 'Build a sorting game. One item appears at a time (banana peel, plastic bottle, tin can, newspaper, crisp packet, glass jar) and the player taps the right bin: food, recycling or rubbish. Correct answers flash green, add a point and show one true fact about what happens to that thing next. A wrong answer gives a gentle hint and lets them try again — no penalty, no scary buzzer. Ten items per round, then a friendly summary of how many were sorted.',
  },
  {
    label: 'SAVE EVERY\nDROP',
    line: 'Fix the drips, fill the barrel',
    Icon: Droplets,
    color: '#38bdf8',
    idea: 'Build a water-saving puzzle. Show a house with five dripping taps and a rain barrel underneath. The player taps each drip to fix it with a spanner sound. As the taps are fixed the barrel fills more slowly and a litres-saved counter climbs. When all five are fixed the garden blooms and a card appears: "A dripping tap can waste more than five thousand litres a year." Calm, satisfying, impossible to lose.',
  },
];

export default function ZappPlanetIdeas({ onSubmit }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.28 }}
      className="w-full max-w-2xl mt-10"
    >
      <div className="flex items-baseline justify-between gap-4 flex-wrap mb-1">
        <p className="text-white/20 text-xs font-black tracking-widest uppercase">
          the planet needs builders
        </p>
        <p className="text-[#e2602a]/70 text-[10px] font-mono uppercase tracking-widest">
          real problems · built kind
        </p>
      </div>
      <p className="text-white/35 text-xs mb-4 leading-relaxed">
        Build something that repairs the world a bit. Every one teaches one true thing while you play.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {PLANET_IDEAS.map((item, i) => (
          <motion.button
            key={item.label}
            onClick={() => onSubmit(item.idea)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.04 }}
            whileHover={{ scale: 1.04, y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="relative flex flex-col justify-between overflow-hidden text-left"
            style={{
              background: 'rgba(244,239,228,0.04)',
              border: `1.5px solid ${item.color}45`,
              borderRadius: 18,
              padding: '14px 14px 12px',
              minHeight: 116,
              boxShadow: `0 8px 28px ${item.color}18`,
            }}
          >
            <item.Icon size={20} style={{ color: item.color }} strokeWidth={2.2} />
            <span
              className="font-black leading-tight whitespace-pre-line mt-3"
              style={{ fontSize: 11, letterSpacing: '0.04em', color: item.color }}
            >
              {item.label}
            </span>
            <span className="text-white/35 text-[10px] leading-snug mt-1">{item.line}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}