import React, { useState } from 'react';
import RoadrunnerPaintedCover from '@/components/roadrunner/RoadrunnerPaintedCover';
import RoadrunnerFrontActions from '@/components/roadrunner/RoadrunnerFrontActions';
import RoadrunnerShare from '@/components/roadrunner/RoadrunnerShare';

export default function RoadrunnerFront() {
  const [shareOpen, setShareOpen] = useState(false);
  return (
    <main className="rrf-painted-front">
      <RoadrunnerPaintedCover />
      <RoadrunnerFrontActions onShare={() => setShareOpen(true)} />
      <RoadrunnerShare open={shareOpen} onClose={() => setShareOpen(false)} painted />
    </main>
  );
}