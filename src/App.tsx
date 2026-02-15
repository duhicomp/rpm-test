import React from 'react';
import { motion } from 'framer-motion';

const DeadCenterGauge = ({ isLoaded = false, hasError = false }) => {
  // 5 Segments spanning -180 to 0 degrees
  const segments = [
    { color: '#ef4444', start: -180, end: -144 },
    { color: '#f97316', start: -144, end: -108 },
    { color: '#fbbf24', start: -108, end: -72 },
    { color: '#a3e635', start: -72, end: -36 },
    { color: '#22c55e', start: -36, end: 0 },
  ];

  const radius = 100;

  return (
    <div className="flex flex-col items-center justify-center p-12 bg-white rounded-[50px] shadow-2xl border border-slate-100">
      <div className="relative w-[450px] h-[250px]">
        {/* We center the viewBox at (0,0). This makes the Hub the absolute center. */}
        <svg viewBox="-120 -120 240 140" className="w-full h-full overflow-visible">
          
          {/* 1. THE 5-COLOR TRACK */}
          {segments.map((s, i) => {
            const polarToX = (a) => radius * Math.cos((a * Math.PI) / 180);
            const polarToY = (a) => radius * Math.sin((a * Math.PI) / 180);
            return (
              <path
                key={i}
                d={`M ${polarToX(s.start)} ${polarToY(s.start)} A ${radius} ${radius} 0 0 1 ${polarToX(s.end)} ${polarToY(s.end)}`}
                fill="none"
                stroke={s.color}
                strokeWidth="24"
                strokeLinecap="butt"
              />
            );
          })}

          {/* 2. THE NEEDLE (RED DIAL)
              We draw it vertically pointing UP. 
              Base: sits on the X-axis (y=0)
              Tip: points to y=-90
          */}
          <motion.g
            // ensure hub-coordinate rotations: rotate(angle cx cy)
            initial={{ attr: { transform: 'rotate(0 0 0)' } }}
            animate={
              hasError
                ? { attr: { transform: 'rotate(-72 0 0)' } }
                : isLoaded
                  ? { attr: { transform: 'rotate(72 0 0)' } }
                  : { attr: { transform: [
                      'rotate(-80 0 0)',
                      'rotate(80 0 0)',
                      'rotate(-40 0 0)',
                      'rotate(60 0 0)',
                      'rotate(-70 0 0)'
                    ] } }
            }
            transition={
              isLoaded || hasError
                ? { type: 'spring', stiffness: 45, damping: 15 }
                : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            {/* The needle base is M -6 0 to 6 0. 
              Since the hub is AT (0,0), this 12px wide base is 
              perfectly centered inside the 32px wide hub.
            */}
            <path 
              d="M -6 0 L 0 -92 L 6 0 Z" 
              fill="#ef4444" 
              style={{ filter: 'drop-shadow(0px 4px 6px rgba(0,0,0,0.3))' }}
            />
          </motion.g>

          {/* 3. THE HUB (Black and Gray Circle) 
              Centered exactly at 0,0 to match the needle pivot.
          */}
          <circle cx="0" cy="0" r="16" fill="#1e293b" /> {/* Black outer */}
          <circle cx="0" cy="0" r="13" fill="#475569" opacity="0.5" /> {/* Gray inner */}
          <circle cx="0" cy="0" r="4" fill="#94a3b8" /> {/* Center pin */}
        </svg>
      </div>

      <div className="mt-4 flex flex-col items-center">
        <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Service Port 5000</span>
        <h2 className="text-2xl font-mono font-black text-slate-800 mt-1 uppercase tracking-tighter">
          {isLoaded ? 'Stable' : 'Scanning'}
        </h2>
      </div>
    </div>
  );
};

export default DeadCenterGauge;