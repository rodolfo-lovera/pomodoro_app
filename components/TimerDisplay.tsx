
import React from 'react';
import { TimerMode } from '../types';

interface TimerDisplayProps {
  timeLeft: number;
  baseTime: number;
  mode: TimerMode;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ timeLeft, baseTime, mode }) => {
  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const seconds = (timeLeft % 60).toString().padStart(2, '0');
  
  const radius = 100;
  const circumference = 2 * Math.PI * radius;
  const progress = timeLeft / baseTime;
  const strokeDashoffset = circumference * (1 - progress);

  const getThemeStrokeColor = () => {
    switch (mode) {
      case TimerMode.FOCUS:
        return 'stroke-red-500';
      case TimerMode.SHORT_BREAK:
        return 'stroke-cyan-500';
      case TimerMode.LONG_BREAK:
        return 'stroke-indigo-500';
    }
  };

  return (
    <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto">
      <svg className="w-full h-full" viewBox="0 0 220 220">
        <circle
          className="stroke-slate-700"
          strokeWidth="8"
          fill="transparent"
          r={radius}
          cx="110"
          cy="110"
        />
        <circle
          className={`${getThemeStrokeColor()} transition-all duration-1000 ease-linear`}
          strokeWidth="8"
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx="110"
          cy="110"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-90 110 110)"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-6xl sm:text-7xl font-black text-white tracking-tighter">
          {minutes}:{seconds}
        </span>
      </div>
    </div>
  );
};

export default TimerDisplay;
