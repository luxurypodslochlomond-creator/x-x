import React from 'react';
import { Check, Clock3, ArrowUpRight, Minus } from 'lucide-react';
import { lampFor, dayWords } from '@/components/roadrunner/trucks/vehicleLamps';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

const STATES = {
  now: { Icon: ArrowUpRight, word: 'Needs attention' },
  soon: { Icon: Clock3, word: 'Upcoming' },
  clear: { Icon: Check, word: 'Recorded' },
  unset: { Icon: Minus, word: 'Not recorded' },
};

export default function VehicleLamp({ state = 'unset', size = 16, days = null, showWords = false }) {
  const { t } = useRoadrunnerLanguage();
  const { Icon, word } = STATES[state] || STATES.unset;
  const text = days !== null && days !== undefined && state !== 'unset' ? dayWords(days) : word;
  return (
    <span className="rr-record-state" data-state={state} title={t(text)}>
      <Icon size={Math.max(size, 16)} strokeWidth={1.8} aria-hidden="true" />
      {showWords ? <span>{t(text)}</span> : <span className="sr-only">{t(text)}</span>}
    </span>
  );
}

export function LineLamp({ line, size = 16, showWords = false }) {
  const { key, days } = lampFor(line?.due_on);
  return <VehicleLamp state={key} size={size} days={days} showWords={showWords} />;
}