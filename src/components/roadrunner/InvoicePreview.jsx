import React, { useLayoutEffect, useRef, useState } from 'react';
import InvoiceSheet from './InvoiceSheet';

const SHEET_WIDTH = 780;

// The invoice is a sheet of A4 and has to stay 780 wide, because that is what gets
// photographed into the PDF. But 780 on a 393-wide phone is not a document, it is a
// sideways crawl. So the sheet is drawn at its true size and then scaled down to
// whatever room it has — the real element is never resized, only the view.
//
// Two things here are load-bearing on a phone, and both were wrong:
//
// 1. The scaled sheet is out of the flow. A transform does not change the space an
//    element occupies, so while the sheet sat in the flow it claimed its full unscaled
//    height — a couple of thousand pixels — for the frame before it was measured, and
//    then snapped down to the scaled height. That snap is the page moving under your
//    thumb every time a ticket is opened, and again every time a row is added.
// 2. It is measured in a layout effect, so the height is right before the first paint
//    rather than one frame after it.
export default function InvoicePreview({ sheetRef, invoice }) {
  const wrapRef = useRef(null);
  const [box, setBox] = useState({ scale: 0, height: 0 });

  useLayoutEffect(() => {
    const outer = wrapRef.current;
    if (!outer) return;

    const measure = () => {
      const sheet = sheetRef.current;
      const scale = Math.min(1, outer.clientWidth / SHEET_WIDTH) || 1;
      const height = Math.round((sheet?.offsetHeight || 0) * scale);
      // only a real change is allowed to touch the page — an identical measurement
      // that still sets state re-renders the whole sheet for nothing
      setBox((prev) => (prev.scale === scale && prev.height === height ? prev : { scale, height }));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(outer);
    if (sheetRef.current) observer.observe(sheetRef.current);
    return () => observer.disconnect();
  }, [sheetRef]);

  return (
    <div ref={wrapRef} style={{ width: '100%' }}>
      <div style={{ position: 'relative', height: box.height || 1, overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: SHEET_WIDTH,
            transform: `scale(${box.scale || 1})`,
            transformOrigin: 'top left',
          }}
        >
          <InvoiceSheet ref={sheetRef} invoice={invoice} />
        </div>
      </div>
    </div>
  );
}