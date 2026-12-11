import React from 'react';

// ── SIX SECONDS, FOR SOMEBODY WHO IS NOT HERE ────────────────────────────────
// Brian, 11 December: "was talking about coolasfuck video for sharing". The page could
// already be sent as a card and as a link; what it could not do was be watched. So the
// mark gets stamped on paper once, and the clip is six seconds of that and nothing else.
//
// The silence is a decision, not a saving. A clip with a soundtrack carries somebody
// else's track, and this page has no business using another person's work to make its
// own line feel bigger. It also means the clip plays in a feed with the sound off, which
// is where most people will meet it.
const CLIP =
  'https://media.base44.com/videos/public/6889f31e76713b9cd47e043c/f8ee24302ce1254b6804d095e19ee113_Share_Clip.mp4';

export default function XEqualsXShareClip() {
  return (
    <section className="covenant-clip" aria-labelledby="send-the-mark">
      <div className="covenant-clip-inner">
        <figure className="covenant-clip-plate">
          {/* Nothing plays until it is asked for, the same as every film on the record. */}
          <video
            src={CLIP}
            controls
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="The mark x equals x stamped in red ink on paper"
          />
        </figure>
        <div className="covenant-clip-say">
          <p className="covenant-kicker">Six seconds</p>
          <h2 id="send-the-mark">If you want to send it on.</h2>
          <p>
            The mark, printed on paper. Nothing said over it and no music under it, so it
            plays the same in a feed with the sound off, and it uses nobody else’s work to
            make its own line feel bigger.
          </p>
          <p className="covenant-clip-save-line">
            {/* A plain link, not a forced download: the file sits on another host, so
                "download" is ignored by every browser and a button that lies is worse
                than a link that opens. From there the phone's own share sheet takes it. */}
            <a className="covenant-clip-save" href={CLIP} target="_blank" rel="noopener noreferrer">
              Open the clip
            </a>
          </p>
          <p className="covenant-clip-note">
            Post it wherever you like. It carries no claim the page above does not make, and
            it asks nothing of whoever sees it.
          </p>
        </div>
      </div>
    </section>
  );
}