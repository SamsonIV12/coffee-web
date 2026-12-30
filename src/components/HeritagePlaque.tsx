import React from 'react';

interface HeritagePlaqueProps {
  title: string;
  subtitle?: string;
}

export const HeritagePlaque: React.FC<HeritagePlaqueProps> = ({ title, subtitle }) => {
  return (
    <div className="flex flex-col items-center text-center mb-8">
      <div className="heritage-plaque px-8 py-2.5 sm:px-10 sm:py-3 rounded-[2px]">
        <h2
          className="font-display text-2xl sm:text-[28px] font-bold tracking-tight leading-tight text-[#fdf9ec]"
          style={{ textWrap: 'balance' }}
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm sm:text-[15px] text-[#fdf9ec] bg-[#2c1d05]/80 border border-[#c9a94e]/50 px-5 py-2 rounded-[2px] leading-relaxed shadow-sm">
          {subtitle}
        </p>
      )}
    </div>
  );
};
