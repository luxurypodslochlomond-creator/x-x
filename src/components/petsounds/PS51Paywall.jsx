import React from 'react';
import { Heart, Shield, ArrowLeft, Star } from 'lucide-react';
import PS51Icon, { PS51Icons } from '@/components/petsounds/PS51CustomIcons';

// ── NO PRICE, NO CARD, NO PAYWALL ────────────────────────────────────────────
// Brian, 3 December: free forever, zero extraction. This panel used to ask £29.99 a
// year and hand the visitor to Stripe. It now lists what is free and opens it. There
// is nothing left in here that can take money, and nothing is held back.

const PROTOCOLS = [
  { icon: 'Science', name: 'Thunderstorm & Fireworks', detail: 'Broad-spectrum noise masking · suppresses sudden sound spikes' },
  { icon: 'Trust', name: 'Vet & Car Anxiety', detail: 'Slow-tempo alpha tones · parasympathetic nervous system' },
  { icon: 'Frequency', name: "Night Anxiety / Can't Settle", detail: 'Delta entrainment · sleep onset support' },
  { icon: 'Rescue', name: 'Rescue Trauma & PTSD', detail: 'Slow heartbeat + warm harmonics · safety signal' },
  { icon: 'Heart', name: 'Grief & Loss', detail: 'Steady ambient companionship · adjustment support' },
  { icon: 'Science', name: 'Cognitive Decline / Dementia', detail: '40Hz gamma isochronic · MIT-published research' },
  { icon: 'Frequency', name: 'Hyperactivity & Reactivity', detail: 'Sub-60 BPM pacing · nervous system anchoring' },
  { icon: 'Paw', name: 'Arthritis & Joint Pain', detail: '40Hz gamma · reduces stress that amplifies pain' },
  { icon: 'Frequency', name: 'Post-Surgery Recovery', detail: 'Calm sonic environment · supports rest & healing' },
  { icon: 'Paw', name: 'Sports & Zoo Animals', detail: 'Pre/post-event protocols · performance & recovery' },
];

export default function PS51Paywall({ onClose }) {
  return (
    <div className="min-h-screen text-white" style={{ background: 'linear-gradient(160deg, #1a0a2e 0%, #0d1f1a 50%, #1a1000 100%)' }}>
      <div className="max-w-lg mx-auto px-5 py-8 pb-16">

        {/* BACK */}
        <button onClick={onClose} className="flex items-center gap-2 text-amber-400/70 hover:text-amber-300 text-sm mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Separation Anxiety stays free
        </button>

        {/* HERO */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-white leading-tight mb-3">
            Heal your bestie.<br/>
            <span style={{ color: '#f59e0b' }}>Forever frequencies.</span>
          </h1>
          <p className="text-gray-400 text-base leading-relaxed">
            MIT-proven sound therapy. Separation anxiety, thunderstorms, pain, grief, dementia — all of them, free. Science that works.
          </p>
        </div>

        {/* PRICE CARD */}
        <div className="rounded-2xl p-6 mb-6 text-center" style={{ background: 'rgba(245,158,11,0.08)', border: '2px solid rgba(245,158,11,0.4)' }}>
          <p className="text-5xl font-black text-white mb-1">Free</p>
          <p className="text-amber-400 font-bold mb-1">always</p>
          <p className="text-gray-500 text-xs">No card · No subscription · No account needed</p>
        </div>

        {/* PROTOCOLS LIST */}
        <div className="space-y-2 mb-7">
          {PROTOCOLS.map((p, i) => {
            const IconComponent = PS51Icons[p.icon];
            return (
            <div key={i} className="flex items-center gap-3 py-2 border-b border-white/5">
              {IconComponent && <IconComponent size={20} style={{ color: '#f59e0b', flexShrink: 0 }} />}
              <div>
                <p className="text-sm font-bold text-white leading-tight">{p.name}</p>
                <p className="text-xs text-gray-600">{p.detail}</p>
              </div>
            </div>
          );
          })}
        </div>

        {/* TRUST */}
        <div className="grid grid-cols-3 gap-3 mb-7">
          {[
            { icon: Shield, label: 'No card needed', sub: 'nothing to cancel' },
            { icon: Heart, label: '10% to rescue', sub: 'animal charities' },
            { icon: Star, label: 'Peer-reviewed', sub: 'published research' },
          ].map(({ icon: Icon, label, sub }, i) => (
            <div key={i} className="text-center p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
              <Icon className="w-5 h-5 mx-auto mb-1 text-amber-400" />
              <p className="text-xs font-bold text-white leading-tight">{label}</p>
              <p className="text-xs text-gray-600">{sub}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
         <button
            onClick={onClose}
            className="w-full py-5 rounded-2xl font-black text-xl text-white transition-all active:scale-95 mb-3 flex items-center justify-center gap-2"
            style={{
              background: 'linear-gradient(135deg, #d4a017, #f59e0b)',
              boxShadow: '0 8px 40px rgba(212,160,23,0.4)',
              color: '#fff',
            }}
          >
            <PS51Icons.Heart size={22} style={{ color: '#fff' }} animate={true} />
            <span>Start listening — free</span>
          </button>

        <p className="text-center text-xs text-gray-500 mt-3 mb-2">
          No payment of any kind. Nothing is held back.
        </p>

        <p className="text-center text-xs text-gray-700">
          Not a substitute for vet care. Complements treatment.
        </p>
      </div>
    </div>
  );
}