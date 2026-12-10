import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar } from 'lucide-react';
import ActionTypeMark from '@/components/climate/ActionTypeMark';
import SubjectMark from '@/components/climate/SubjectMark';
import RecordKindStamp from '@/components/climate/RecordKindStamp';

// Action types from Janine's spec — each gets its own drawn mark (ActionTypeMark), in
// the record's own hand rather than a borrowed glyph, so the card reads at a glance.
const ACTION_TYPES = {
  cleanup: { label: 'Cleanup', color: '#1e3a2b' },
  planting: { label: 'Planting', color: '#1e3a2b' },
  meeting: { label: 'Meeting', color: '#0f5f7a' },
  policy_submission: { label: 'Policy', color: '#0f5f7a' },
  workshop: { label: 'Workshop', color: '#0f5f7a' },
  monitoring: { label: 'Monitoring', color: '#1e3a2b' },
  other: { label: 'Action', color: '#5a5246' },
};

function fmtDate(d) {
  if (!d) return '';
  try {
    const dt = new Date(d);
    if (isNaN(dt.getTime())) return '';
    return dt.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  } catch { return ''; }
}

export default function ActionCard({ action }) {
  const meta = ACTION_TYPES[action.action_type] || ACTION_TYPES.other;
  return (
    <Link
      to={`/ClimateDetail/action/${action.id}`}
      className="record-action-entry relative flex min-h-[140px] w-full flex-col border border-record-ink/30 border-t-[3px] border-t-record-action bg-record-paper text-left transition-transform duration-100 active:scale-95"
    >
      {/* ── THE PICTURE THE HAND TOOK, IF THERE IS ONE ────────────────────────────
          The shutter on the form takes a photograph of the thing itself. An action card
          that stored it and never showed it would be the record asking for evidence and
          then filing it in a drawer, so it stands at the head of the card. Nothing here
          plays or loads twice: one picture, one address, and no credit separated from it. */}
      {action.image_url && (
        <img src={action.image_url} alt={action.image_credit ? `Photograph — ${action.image_credit}` : ''}
          loading="lazy" className="h-[150px] w-full border-b border-record-ink/20 object-cover" />
      )}
      <div className="flex-1 p-4">
        <div className="flex items-center gap-2 mb-1.5">
          {/* The same stamp a solution and a crisis wear, so the three kinds are one
              vocabulary rather than three labels in three different hands. */}
          <RecordKindStamp kind="action" />
          {/* The record's own drawing of what the action is about, where a borrowed glyph
              used to sit: an action on water and a solution on water now wear the same mark. */}
          {action.category
            ? <SubjectMark subject={action.category} size={15} className="shrink-0" />
            : <ActionTypeMark type={action.action_type} size={14} className="text-record-action" />}
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-record-muted">
            {meta.label}
          </span>
        </div>
        <h3 className="font-display text-base font-bold uppercase leading-tight text-record-ink">
          {action.title}
        </h3>
        <p className="record-meta record-action-copy mt-2 line-clamp-2 font-body text-record-muted">
          {action.description}
        </p>
      </div>
      <div className="flex items-center gap-2 px-4 pb-4 text-[9px] font-mono text-[#5a5246]">
        {action.date && (
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />{fmtDate(action.date)}
          </span>
        )}
        {(action.country || action.region_rough) && (
          <span className="flex items-center gap-1 truncate">
            <MapPin className="w-3 h-3" />{action.region_rough || action.country}
          </span>
        )}
      </div>
    </Link>
  );
}