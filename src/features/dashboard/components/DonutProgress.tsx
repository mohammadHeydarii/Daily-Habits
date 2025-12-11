import React from 'react';
import Svg, { Circle } from 'react-native-svg';

interface DonutProgressProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
}

export const DonutProgress: React.FC<DonutProgressProps> = ({
  percent,
  size = 72,
  strokeWidth = 8,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampPercent = Math.max(0, Math.min(100, percent));
  const strokeDashoffset =
    circumference - (clampPercent / 100) * circumference;

  return (
    <Svg width={size} height={size}>
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#e5e7eb"
        strokeWidth={strokeWidth}
        fill="none"
      />
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#2dc46a"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={strokeDashoffset}
        rotation={-90}
        originX={size / 2}
        originY={size / 2}
      />
    </Svg>
  );
};
