import React from 'react';
import { tollRemaining, tollPercent, tollX, tollY } from '@/components/climate/xEqualsXToll';

export default function XEqualsXTollPlot({ rate, passes }) {
  const curve = Array.from({ length: 101 }, (_, n) => `${n ? 'L' : 'M'}${tollX(n)},${tollY(tollRemaining(rate, n))}`).join(' ');
  const value = tollRemaining(rate, passes);
  return (
    <svg className="covenant-toll-plot" viewBox="0 0 600 214" role="img" aria-label={`${rate}% taken per pass. After ${passes} passes, ${tollPercent(value)} remains. The horizontal comparison takes nothing.`}>
      <line className="toll-axis" x1="20" x2="580" y1="174" y2="174" />
      {[0, 25, 50, 75, 100].map((n) => (
        <g key={n}>
          <line className="toll-grid" x1={tollX(n)} x2={tollX(n)} y1="24" y2="174" />
          <text className="toll-tick" x={tollX(n)} y="199" textAnchor="middle">{n}</text>
        </g>
      ))}
      <path className="toll-area" d={`${curve} L580,174 L20,174 Z`} />
      <line className="toll-baseline" x1="20" x2="580" y1="24" y2="24" />
      <path className="toll-curve" d={curve} />
      <line className="toll-cursor" x1={tollX(passes)} x2={tollX(passes)} y1="20" y2="174" />
      <circle className="toll-point" cx={tollX(passes)} cy={tollY(value)} r="5" />
    </svg>
  );
}