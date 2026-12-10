import React from 'react';
import { Link } from 'react-router-dom';
import { MarkClose } from '@/components/climate/RecordFootMarks';
import RecordPhoneDirectory from '@/components/climate/RecordPhoneDirectory';
import RecordTextSize from '@/components/climate/RecordTextSize';
import '@/components/climate/record-phone-explore.css';

// A fitted index, not the old full-height gallery. The dialog still owns focus and Escape.
export default function RecordPhoneExplore({ dialogRef, onClose }) {
  return (
    <dialog ref={dialogRef} id="record-contents" aria-labelledby="record-contents-title"
      className="climate-record record-phone-sheet"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === dialogRef.current) onClose(); }}>
      <div className="record-phone-sheet-panel">
        <header className="record-phone-sheet-head">
          <h2 id="record-contents-title">Explore the record</h2>
          <button type="button" autoFocus onClick={onClose} aria-label="Close Explore">
            <span>Close</span><MarkClose size={20} />
          </button>
        </header>
        <div className="record-phone-sheet-body">
          <RecordPhoneDirectory onNavigate={onClose} />
        </div>
        <footer className="record-phone-sheet-foot">
          <Link to="/ClimateGuide" onClick={onClose}>Every control, written out <span aria-hidden="true">→</span></Link>
          <RecordTextSize compact />
        </footer>
      </div>
    </dialog>
  );
}