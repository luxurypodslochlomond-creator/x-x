import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Waves, TreePine, Leaf, Droplets, Sun, Recycle } from 'lucide-react';
import ZappRealThings from '@/components/zapp/ZappRealThings';

// ── THE PLANET NEEDS BUILDERS ───────────────────────────────────────────────────
// Brian, 5 December: "ZAPP needs more about challenge our planet facing bro… for kids…
// educational bro… safe… all ages." Then, an hour later, the better question: "crisis
// action solution style you think useful?"
//
// Yes. The record already has three doors and a child can hold all three in one hand:
// a CRISIS is what is happening, an ACTION is what a person does about it, and a SOLUTION
// is a thing that works and can be copied. Six loose topics taught a child that nature is
// nice. These three words teach them how the world is described by people who are trying
// to fix it — which is the whole education, and it is the record's own grammar rather than
// a curriculum invented for children.
//
// Three rules, and they are the same three the rest of ZAPP keeps:
//
// 1. A GAME FIRST, THE FACT AS THE REWARD. A child gets bored in four seconds if the
//    learning arrives before the play, so every build here is something to do with the
//    hands, and the true thing is what they are given when they have done it. Never a
//    quiz in front of the fun.
// 2. NOTHING FRIGHTENING, AND NOTHING LOSABLE. They are told what is happening and what
//    can be done about it, in that order. Nobody loses, nothing can be failed, and no
//    animal is ever shown hurt — only rescued.
// 3. IT ENDS WITH ONE THING THEY CAN DO TODAY. A build that leaves a child with a fact
//    and no move teaches helplessness. Every one of these ends on something a seven-year-
//    old can actually do this afternoon.
//
// And it is connected rather than pretend: every card here is about something that is
// really on the record, and the section says so, with the door to go and read it. The
// child builds the repair, then meets the real entry it belongs beside.
const DOORS = {
  crisis: { word: 'Crisis', colour: '#b3261e', note: 'what is happening' },
  action: { word: 'Action', colour: '#2563eb', note: 'what a person does' },
  solution: { word: 'Solution', colour: '#16a34a', note: 'what works, and can be copied' },
};

const PLANET_IDEAS = [
  {
    door: 'crisis',
    label: 'CLEAN THE\nOCEAN',
    line: 'Rescue the creatures from plastic',
    mark: 'A bold simple badge for cleaning the ocean: a sea turtle inside a wave, two colours, thick shapes, no text, for a child to print and stick up',
    Icon: Waves,
    idea: 'Build a game where you rescue sea creatures from plastic. Show a bright rock pool with six friendly animals (a turtle, a fish, a crab, a seahorse, a starfish and a dolphin) and ten pieces of floating plastic. The player taps plastic to clear it — each piece disappears with a soft plop and a counter rises. Never show a hurt animal; show the rescue. When the water is clear the animals swim and a card appears: "A rubbish truck of plastic goes into the sea every single minute." Then one thing they can do today: "Take one piece of plastic off a beach, a street or a school field." Warm, no timer, nothing to lose.',
  },
  {
    door: 'crisis',
    label: 'COOL THE\nSTREET',
    line: 'Plant trees, drop the heat',
    mark: 'A bold simple badge for a cooler street: one big tree shading three small houses, two colours, thick shapes, no text, for a child to print and stick up',
    Icon: TreePine,
    idea: 'Build a city-cooling game. Show a street of eight grey houses with a big temperature meter at the top reading 34 degrees. The player taps the gaps between houses to plant trees. Each tree drops the meter a degree, turns the street greener and adds birdsong. At 24 degrees the street is green, the birds come back and a happy chime plays. Then a card: "A big tree can cool the air around it by up to five degrees." Then one thing they can do today: "Find the hottest, barest bit of your street or playground and ask who could plant something there." Kind, simple, impossible to fail.',
  },
  {
    door: 'action',
    label: 'BRING BACK\nTHE BEES',
    line: 'Plant a garden that buzzes',
    mark: 'A bold simple badge for saving bees: one bee above a wildflower, two colours, thick shapes, no text, for a garden sign',
    Icon: Leaf,
    idea: 'Build a garden game where you plant wildflowers to bring the bees back. Show a 3x3 garden grid. Tap a square to plant a flower and pick from four bright colours. Each flower attracts a bee that flies in and buzzes using the Web Audio API. A bee counter rises at the top. Fill all nine squares and the whole garden hums. Then a card: "Bees help pollinate about a third of the food we eat." Then one thing they can do today: "Put a saucer of water with a stone in it outside for the bees." Cheerful, gentle, nothing can be lost.',
  },
  {
    door: 'action',
    label: 'SAVE EVERY\nDROP',
    line: 'Fix the drips, fill the barrel',
    mark: 'A bold simple badge for saving water: one big water drop beside a tap, two colours, thick shapes, no text, for a bathroom sticker',
    Icon: Droplets,
    idea: 'Build a water-saving puzzle. Show a house with five dripping taps and a rain barrel underneath. The player taps each drip to fix it with a spanner sound. As the taps are fixed the barrel fills more slowly and a litres-saved counter climbs. When all five are fixed the garden blooms. Then a card: "A dripping tap can waste more than five thousand litres a year." Then one thing they can do today: "Go and listen to the taps in your house. Turn off the one that is dripping." Calm, satisfying, no way to lose.',
  },
  {
    door: 'solution',
    label: 'POWER THE\nTOWN',
    line: 'Sun, wind, water — no smoke',
    mark: 'A bold simple badge for clean power: a sun and one wind turbine, two colours, thick shapes, no text, for a school poster',
    Icon: Sun,
    idea: 'Build a town where the player chooses where the power comes from. Three big friendly buttons: Sun, Wind and Water. Each adds a real power source to the scene — spinning turbines, a solar roof, a water wheel — and the town lights come on and stay on. A sky meter shows the air getting clearer with every clean choice. If the player picks the smoky option, the sky greys and a kind helper suggests trying the sun instead — never a telling-off. Then a card: "Sun and wind make electricity without any smoke at all." Then one thing they can do today: "Find out where your town gets its electricity, and tell somebody what you found."',
  },
  {
    door: 'solution',
    label: 'SORT IT\nOUT',
    line: 'Recycling, one tap at a time',
    mark: 'A bold simple badge for sorting waste: three bins in a row with one arrow looping round them, two colours, thick shapes, no text, for a kitchen bin sticker',
    Icon: Recycle,
    idea: 'Build a sorting game. One item appears at a time (banana peel, plastic bottle, tin can, newspaper, crisp packet, glass jar) and the player taps the right bin: food, recycling or rubbish. A correct answer flashes green, adds a point and shows one true fact about what happens to that thing next. A wrong answer gives a gentle hint and lets them try again — no penalty, no scary buzzer. Ten items a round, then a friendly summary. Then one thing they can do today: "Sort one bin in your house properly, all the way to the bottom."',
  },
];

export default function ZappPlanetIdeas({ onSubmit }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.18 }}
      className="w-full max-w-2xl mt-8"
    >
      <div className="flex items-baseline justify-between gap-4 flex-wrap mb-1">
        <p className="text-[#f4efe4]/80 text-sm font-black tracking-widest uppercase">
          the planet needs builders
        </p>
        <p className="text-[#e2602a]/70 text-[10px] font-mono uppercase tracking-widest">
          real problems · built kind
        </p>
      </div>

      {/* The record's own three doors, said plainly, so a child leaves with the shape of
          the argument and not just a nice feeling about bees. */}
      <p className="text-white/45 text-xs mb-3 leading-relaxed">
        Three doors: a crisis is what is happening, an action is what a person does about it,
        and a solution is a thing that works and can be copied.
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {Object.entries(DOORS).map(([key, d]) => (
          <span
            key={key}
            className="px-2 py-1 font-mono uppercase"
            style={{
              fontSize: 9,
              letterSpacing: '0.16em',
              color: d.colour,
              border: `1px solid ${d.colour}55`,
              borderRadius: 4,
            }}
          >
            {d.word} · {d.note}
          </span>
        ))}
      </div>

      {/* ── THE CONNECTION, AND IT IS THE REAL ONE ─────────────────────────────────
          Brian, 8 December: "needs to be connected bri, not feel not thought about."
          So the first thing under the three words is not a topic somebody wrote for
          children — it is what is actually on the record this minute, read live, with the
          door to go and read it. If the record has nothing published, this does not appear
          at all rather than showing a friendly stand-in. */}
      <ZappRealThings onSubmit={onSubmit} />

      <p className="text-white/45 text-xs mb-3 leading-relaxed">
        Or start from one of these six, already thought through end to end:
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {PLANET_IDEAS.map((item, i) => {
          const door = DOORS[item.door];
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.04 }}
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.99 }}
              className="relative flex flex-col justify-between overflow-hidden text-left"
              style={{
                background: 'rgba(244,239,228,0.04)',
                border: `1.5px solid ${door.colour}55`,
                borderRadius: 18,
                padding: '15px 14px 11px',
                minHeight: 142,
                boxShadow: `0 8px 28px ${door.colour}18`,
              }}
            >
              <button type="button" onClick={() => onSubmit(item.idea)} className="flex flex-col text-left">
                <div className="flex items-center justify-between">
                  <item.Icon size={20} style={{ color: door.colour }} strokeWidth={2.2} />
                  <span
                    className="font-mono uppercase"
                    style={{ fontSize: 8, letterSpacing: '0.16em', color: door.colour }}
                  >
                    {door.word}
                  </span>
                </div>
                <span
                  className="font-black leading-tight whitespace-pre-line mt-3"
                  style={{ fontSize: 12, letterSpacing: '0.04em', color: '#f4efe4' }}
                >
                  {item.label}
                </span>
                <span className="text-white/35 text-[10px] leading-snug mt-1">{item.line}</span>
              </button>

              {/* A cause has a mark as well as a game. A child who has built the rescue can
                  draw its badge, print it and stick it on the bin it belongs to — which is the
                  difference between a game about a thing and a thing they did. Brian's friends
                  were already using the logo room on its own; this gives them the reason. */}
              <Link
                to={`/Studio/Logo?mark=${encodeURIComponent(item.mark)}`}
                className="mt-2 inline-block font-mono uppercase"
                style={{ fontSize: 9, letterSpacing: '0.14em', color: door.colour }}
              >
                make its mark →
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* The connection, said out loud: these are not invented for children. */}
      <p className="text-white/30 text-[11px] mt-4 leading-relaxed">
        Each one ends with one thing you can do today, and every cause has a mark to make.{' '}
        <Link to="/TogetherChangeClimate" className="text-[#e2602a]/80 underline hover:text-[#e2602a]">
          Read the real entries on the record
        </Link>{' '}
        after you build.
      </p>
    </motion.div>
  );
}