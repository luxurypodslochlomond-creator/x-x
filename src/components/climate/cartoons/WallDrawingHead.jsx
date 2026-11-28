import React from 'react';
import { Link } from 'react-router-dom';
import { Presentation, Printer, HeartHandshake } from 'lucide-react';
import CartoonSignal from '@/components/climate/cartoons/CartoonSignal';

export default function WallDrawingHead() {
  return <header className="press-wall-head">
    <div className="wall-drawings-heading">
      <div>
        <p className="press-eyebrow">CartoonAFRICA · CEEW’s What On Earth! · contributing artists</p>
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