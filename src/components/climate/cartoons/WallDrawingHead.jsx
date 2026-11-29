import React from 'react';
import { Link } from 'react-router-dom';
import { Presentation, Printer, HeartHandshake } from 'lucide-react';
import CartoonSignal from '@/components/climate/cartoons/CartoonSignal';

export default function WallDrawingHead() {
  return <header className="press-wall-head">
    <div className="wall-drawings-heading">
      <div>
        {/* Brian, 29 November, the morning of the workshop: this line read "CartoonAFRICA ·
            CEEW's What On Earth! · contributing artists", sitting at the top of the WHOLE
            wall — and the drawings under it are Francis's first. So a reader was told those
            three were where the wall came from, when CEEW's commissions are one group
            further down and every drawing already carries its own credit. The top of the
            wall now says what is true of all of it: many hands, credited one by one. */}
        <p className="press-eyebrow">Many hands · many countries · each drawing credited where it hangs</p>
        <h2 id="press-wall-title" className="press-wall-title">The drawings.</h2>
      </div>
      {/* Each of these carried only words, and on a phone the three of them wrapped to
          three lines above a wall of drawings. A mark beside the word makes it a sign. */}
      <nav className="wall-drawings-tools" aria-label="Use the wall">
        <Link to="/ClimateCartoons/Thread"><Presentation size={13} aria-hidden="true" /> Present</Link>
        <Link to="/ClimateCartoons/Print"><Printer size={13} aria-hidden="true" /> Print a show</Link>
        <a href="#wall-money"><HeartHandshake size={13} aria-hidden="true" /> Stand behind the work</a>
      </nav>
    </div>
    <CartoonSignal />
    <p className="press-wall-line press-wall-swipe">Swipe along the wall. Tap a drawing to look closer.</p>
  </header>;
}