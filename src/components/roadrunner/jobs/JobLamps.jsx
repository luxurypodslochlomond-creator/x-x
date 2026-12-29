import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { LAMP, jobStage } from '@/components/roadrunner/jobs/jobTraffic';
import LampLens from '@/components/roadrunner/LampLens';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THREE LAMPS, THE WAY THE SHEET HAS THREE TICKS ───────────────────────────
// POD RETURNED · INVOICE SENT · INVOICE PAID. On the list they are small and read-only; in the
// editor they are tapped, because a driver finishing a job is standing at the back of a trailer
// with one hand free, and a tick he can light with a thumb is the whole of what this needs.
const FLAGS = [
  { key: 'pod_returned', lamp: RR.amber, word: 'POD' },
  { key: 'invoice_sent', lamp: RR.amber, word: 'invoice' },
  { key: 'invoice_paid', lamp: '#5FB894', word: 'paid' },
];

// The pale centre of each face. One map, so a lamp in a list burns exactly the way the same
// lamp burns on the dash — see LampLens for why that matters.
const CORE = { amber: '#FFF3D2', green: '#DFFFF3', red: '#FFD9CE', off: '#F5F2EA' };

export function Lamp({ lamp = 'off', size = 8, glow = true }) {
  const colour = LAMP[lamp] || LAMP.off;
  return (
    <LampLens
      ink={colour}
      core={CORE[lamp] || CORE.off}
      lit={lamp !== 'off' && glow !== false}
      size={size}
      halo={`${colour}44`}
    />
  );
}

export default function JobLamps({ job = {}, onToggle }) {
  const { t } = useRoadrunnerLanguage();
  if (!onToggle) return <span className="rr-job-state">{t(jobStage(job).word)}</span>;
  const wording = { pod_returned: 'POD returned', invoice_sent: 'Invoice sent', invoice_paid: 'Payment received' };
  return (
    <div className="rr-job-checks">
      {FLAGS.map(({ key }) => (
        <label className="rr-job-check" key={key}>
          <input type="checkbox" checked={Boolean(job[key])} onChange={(event) => onToggle(key, event.target.checked)} />
          <span>{t(wording[key])}</span>
        </label>
      ))}
    </div>
  );
}