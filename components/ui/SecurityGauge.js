'use client';

import { useEffect, useState } from 'react';

export default function SecurityGauge({ score = 0, size = 200 }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  const radius = (size - 20) / 2;
  const circumference = radius * Math.PI;
  const offset = circumference - (animatedScore / 100) * circumference;
  
  const getColor = () => {
    if (score >= 70) return '#CCFF00'; // Acid green - Good
    if (score >= 40) return '#00E5FF'; // Cyber blue - Fair
    return '#FF4444'; // Red - At Risk
  };

  const getLabel = () => {
    if (score >= 70) return 'Good';
    if (score >= 40) return 'Fair';
    return 'At Risk';
  };

  return (
    <div className="relative inline-flex items-center justify-center gauge-glow">
      <svg width={size} height={size / 2 + 20} className="transform -rotate-90">
        {/* Background arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={0}
          className="origin-center"
          style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
        />
        {/* Progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={getColor()}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="origin-center transition-all duration-1000 ease-out"
          style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-4">
        <span className="text-4xl font-bold" style={{ color: getColor() }}>
          {animatedScore}
        </span>
        <span className="text-sm text-muted-foreground mt-1">{getLabel()}</span>
      </div>
    </div>
  );
}
