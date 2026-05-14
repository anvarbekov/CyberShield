'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const RISK_LEVELS = [
  { max: 25, label: 'LOW', color: '#34d399', glow: 'rgba(52,211,153,0.6)' },
  { max: 50, label: 'MEDIUM', color: '#fbbf24', glow: 'rgba(251,191,36,0.6)' },
  { max: 75, label: 'HIGH', color: '#f97316', glow: 'rgba(249,115,22,0.6)' },
  { max: 100, label: 'CRITICAL', color: '#ef4444', glow: 'rgba(239,68,68,0.6)' },
];

function getRiskInfo(score) {
  return RISK_LEVELS.find(l => score <= l.max) || RISK_LEVELS[RISK_LEVELS.length - 1];
}

export default function RiskMeter({ score = 62, label = 'Overall Risk Score', size = 160 }) {
  const canvasRef = useRef(null);
  const risk = getRiskInfo(score);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const cx = size / 2, cy = size / 2;
    const r = (size / 2) - 16;
    const startAngle = Math.PI * 0.75;
    const totalAngle = Math.PI * 1.5;

    canvas.width = size;
    canvas.height = size;
    ctx.clearRect(0, 0, size, size);

    // Track BG
    ctx.beginPath();
    ctx.arc(cx, cy, r, startAngle, startAngle + totalAngle);
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Arc segments (colored track)
    const segColors = ['#34d399', '#fbbf24', '#f97316', '#ef4444'];
    segColors.forEach((color, i) => {
      const segStart = startAngle + (totalAngle / 4) * i;
      const segEnd = segStart + totalAngle / 4;
      ctx.beginPath();
      ctx.arc(cx, cy, r, segStart, segEnd);
      ctx.strokeStyle = color + '30';
      ctx.lineWidth = 12;
      ctx.lineCap = i === 0 ? 'round' : 'butt';
      ctx.stroke();
    });

    // Value arc
    const valueAngle = startAngle + (totalAngle * score) / 100;
    const grad = ctx.createLinearGradient(0, 0, size, 0);
    grad.addColorStop(0, '#34d399');
    grad.addColorStop(0.5, '#fbbf24');
    grad.addColorStop(1, risk.color);

    ctx.beginPath();
    ctx.arc(cx, cy, r, startAngle, valueAngle);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    // Glow
    ctx.shadowColor = risk.glow;
    ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Needle dot
    const nx = cx + r * Math.cos(valueAngle);
    const ny = cy + r * Math.sin(valueAngle);
    ctx.beginPath();
    ctx.arc(nx, ny, 6, 0, Math.PI * 2);
    ctx.fillStyle = risk.color;
    ctx.shadowColor = risk.glow;
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
  }, [score, size, risk]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <canvas ref={canvasRef} />

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ paddingTop: size * 0.1 }}>
          <motion.span
            key={score}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="font-syne font-black text-white"
            style={{ fontSize: size * 0.22 }}
          >
            {score}
          </motion.span>
          <span
            className="font-mono font-bold"
            style={{ color: risk.color, fontSize: size * 0.085 }}
          >
            {risk.label}
          </span>
        </div>
      </div>

      {label && (
        <p className="text-xs text-white/35 font-mono mt-1 text-center">{label}</p>
      )}
    </div>
  );
}
