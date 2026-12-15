import React from 'react';
import RoadrunnerPaintedCover from '@/components/roadrunner/RoadrunnerPaintedCover';

// The yard is the painting and the foot, and nothing else. The explanation that used to sit
// under the painting — private, and how to send the card — is on the back of the motor now
// (see RoadrunnerPaintedFooter), which is where a man looks once he has finished reading.
export default function RoadrunnerFront() {
  return (
    <main className="rrf-painted-front">
      <RoadrunnerPaintedCover />
    </main>
  );
}