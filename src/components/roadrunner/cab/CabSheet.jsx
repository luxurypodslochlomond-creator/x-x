import React from 'react';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import '@/components/roadrunner/cab/cab-controls.css';

export default function CabSheet({ title, note, error, onClose, children }) {
  const { t } = useRoadrunnerLanguage();
  return <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}>
    <DialogContent data-roadrunner="" className="rr-cab-sheet" aria-describedby={note ? 'rr-cab-sheet-description' : undefined}>
      <header className="rr-cab-sheet-head">
        <div className="rr-cab-sheet-heading">
          <DialogTitle>{title}</DialogTitle>
          <DialogClose asChild><button type="button" className="rr-cab-sheet-close">{t('Close')}</button></DialogClose>
        </div>
        {note && <DialogDescription id="rr-cab-sheet-description" className="rr-cab-sheet-note">{note}</DialogDescription>}
      </header>
      <div className="rr-cab-sheet-body">
        {error && <p role="alert" className="rr-cab-error">{error}</p>}
        {children}
      </div>
    </DialogContent>
  </Dialog>;
}