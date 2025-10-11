'use client';

import React from 'react';
import clsx from 'clsx';

type Props = {
  label: string;
  bgColor?: string;
  borderColor?: string;
  textColor?: string;
  onClick?: () => void;
};

export const AngleButton: React.FC<Props> = ({
  label,
  bgColor,
  borderColor,
  textColor,
  onClick,
}) => {
  // Outer border shape (slightly larger)
  const outerClip = 'polygon(4px 0, calc(100% - 8px) 0, 100% 8px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 8px 100%, 0 calc(100% - 8px), 0 4px)';
  // Inner button shape (inset more)
  const innerClip = 'polygon(6px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 10px 100%, 0 calc(100% - 10px), 0 6px)';

  return (
    <div className="relative w-[202px] h-[46px]">
      {/* Outer border layer */}
      <div
        className="absolute inset-0 z-0"
        style={{
          border: `2px solid ${borderColor}`,
          WebkitClipPath: outerClip,
          clipPath: outerClip,
          boxSizing: 'border-box',
        }}
      />

      {/* Button content layer */}
      <button
        onClick={onClick}
        className={clsx(
          'relative z-10 w-full h-full flex items-center justify-center font-bold font-mono text-xs uppercase tracking-[0.2em]',
          'transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]'
        )}
        style={{
          color: textColor,
          backgroundColor: bgColor,
          WebkitClipPath: innerClip,
          clipPath: innerClip,
        }}
      >
        {label}
      </button>
    </div>
  );
};
