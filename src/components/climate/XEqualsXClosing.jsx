import React from 'react';
import { Link } from 'react-router-dom';

export default function XEqualsXClosing() {
  return (
    <section className="principle-section principle-future" aria-labelledby="who-comes-after">
      <div className="principle-inner">
        <p className="principle-eyebrow">For those here. For those not here yet.</p>
        <h2 id="who-comes-after" className="principle-heading">The future<br /><span>cannot click consent.</span></h2>
        <p className="principle-intro">The people who come after us will live with choices they did not make. So will the rest of the living world.</p>
        <p>Less harm is still possible. Evidence can help people act together. A public record can help keep that evidence within reach.</p>
        <p className="principle-underlined"><strong>A record is not a rescued forest.</strong><br />What people can do with it is the point.</p>
        <p className="principle-origin-credit">Following Janine M. H. Selendy’s work through Horizon International: “Together we can change the course of climate change.” <Link to="/ClimateFounder">Her work, in her own account →</Link></p>
        <p className="principle-fineprint">Built with BASE 1. Human responsibility. Our words: <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>. Code: <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener noreferrer">AGPL-3.0</a>. Other people’s work keeps its own rights and credits. This is not a confidential whistleblowing service.</p>
      </div>
    </section>
  );
}