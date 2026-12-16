import React, { useEffect, useState } from 'react';
import { ROADRUNNER_PAINTING, ROADRUNNER_PAINTING_WIDE, ROADRUNNER_PAINTING_ALT } from '@/components/roadrunner/roadrunnerPainting';
import useV8Audio from '@/hooks/useV8Audio';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function RoadrunnerPaintedCover() {
  const { t } = useRoadrunnerLanguage();
  const beep = useV8Audio();
  const [soundError, setSoundError] = useState('');

  // ── THE LAMPS ANSWER THE MOTOR ───────────────────────────────────────────────
  // While Benji's recording is turning, the sidelights painted on her come up a little in the
  // painting itself, and they go out when it stops. Not a pulse and not a loop: the light is
  // on for exactly as long as the sound is, which is the only claim a picture of a motor is
  // entitled to make. It listens to the yard rather than owning a second Audio element, so
  // there is still one motor and not two.
  const [running, setRunning] = useState(false);
  useEffect(() => {
    const onMotor = (event) => setRunning(Boolean(event.detail?.playing));
    window.addEventListener('roadrunner:motor', onMotor);
    return () => window.removeEventListener('roadrunner:motor', onMotor);
  }, []);

  // ── THE TRUCK GIVES THE MOTOR, NOT A STAND-IN FOR IT ─────────────────────────
  // Brian, 15 December: the megaphone icon came off the sign, and the sounds moved into the
  // things the yard is actually made of. Then he caught the fault himself: the painting was
  // still firing the synthesised horn while the bird and the name played Benji's recording,
  // so the yard had two motors depending on where a thumb landed — and on a phone the
  // painting is most of the screen. All three now play the one file. The picture of the
  // motor makes the sound of the motor, and nothing on this page plays anything else.
  const sound = async () => {
    setSoundError('');
    try {
      await beep();
    } catch (error) {
      setSoundError(error.message === 'This browser cannot play this sound.'
        ? t('This browser cannot play this sound.')
        : t('Sound could not start. Tap again to retry.'));
    }
  };

  return (
    <figure className={running ? 'rrf-painted-cover is-running' : 'rrf-painted-cover'}>
      {/* ── THE PICTURE EXPLAINS ITSELF ──────────────────────────────────────────
          Brian, 15 December: take the sentence off the painting and bring the lid up. He is
          right, and for the reason a signwriter would give: a line of small type under a
          picture is a museum label, and this is a yard. The painting is the thing; a caption
          telling a haulier it is "the book's own painting" is the product talking about
          itself underneath its own best work. So the picture runs to the edge of the paper
          and the back of the motor comes straight up under it — nothing between the work and
          the lid. The alt text stays, because that sentence was never for the eye anyway. */}
      <button type="button" onClick={sound} className="rrf-painting-button" aria-label={t('Play the engine')} title={t('Play the engine')}>
        {/* ── TWO PAINTINGS, ONE YARD ──────────────────────────────────────────────
            A portrait plate cannot fill a desktop screen and a panorama cannot fill a phone,
            so the browser is given both and picks one: the wide painting above 900px, the
            portrait in the hand. Only the one being shown is downloaded. */}
        <picture>
          <source media="(min-width: 900px)" srcSet={ROADRUNNER_PAINTING_WIDE} />
          <img className="rrf-painting" src={ROADRUNNER_PAINTING} alt={t(ROADRUNNER_PAINTING_ALT)} width="800" height="1000" fetchPriority="high" decoding="async" />
        </picture>
      </button>
      {/* The light of her own sidelights, laid over the paint rather than drawn into it, so the
          picture is still the picture when the motor is off. */}
      <span className="rrf-painting-lamps" aria-hidden="true" />
      {soundError ? <p role="alert" className="rrf-painting-error">{soundError}</p> : null}
    </figure>
  );
}