import React, { useEffect, useRef, useState } from 'react';
import InvoiceSheet from './InvoiceSheet';

const SHEET_WIDTH = 780;

// The invoice is a sheet of A4 and has to stay 780 wide, because that is what
// gets photographed into the PDF. But 780 on a 393-wide phone is not a document,
// it is a sideways crawl. So the sheet is drawn at its true size and then scaled
// down to whatever room it has — the real element is never resized, only the view.
export default function InvoicePreview({ sheetRef, invoice }) {
  const wrapRef = useRef(null);
  const [box, setBox] = useState({ scale: 1, height: 0 });

  useEffect(() => {
    const outer = wrapRef.current;
    if (!outer) return;

    const measure = () => {
      const sheet = sheetRef.current;
      const scale = Math.min(1, outer.clientWidth / SHEET_WIDTH);
      setBox({ scale, height: Math.round((sheet?.offsetHeight || 0) * scale) });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(outer);
    if (sheetRef.current) observer.observe(sheetRef.current);
    return () => observer.disconnect();
  }, [sheetRef]);

  return (
    <div ref={wrapRef} style={{ width: '100%', overflow: 'hidden' }}>
      <div style={{ height: box.height || undefined, overflow: 'hidden' }}>
        <div style={{ width: SHEET_WIDTH, transform: `scale(${box.scale})`, transformOrigin: 'top left' }}>
          <InvoiceSheet ref={sheetRef} invoice={invoice} />
        </div>
      </div>
    </div>
  );
}