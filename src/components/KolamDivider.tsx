import React from 'react';

interface KolamDividerProps {
  animated?: boolean;
}

export const KolamDivider: React.FC<KolamDividerProps> = ({ animated = true }) => {
  return (
    <div className="w-full py-2.5 bg-[#710000] overflow-hidden shadow-inner border-y border-[#C5A059]/30 flex items-center relative z-20">
      <div className={`flex w-[200%] ${animated ? 'animate-ticker' : ''}`}>
        <div className="flex items-center w-1/2 justify-around shrink-0">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="flex-shrink-0 h-7 w-24 overflow-hidden flex items-center justify-center">
              <img
                src="/assets/border%20design.jpeg"
                alt="Sacred Horizontal Kolam Border"
                className="h-28 w-7 max-w-none transform rotate-90 object-cover"
              />
            </div>
          ))}
        </div>
        <div className="flex items-center w-1/2 justify-around shrink-0">
          {[...Array(12)].map((_, i) => (
            <div key={`dup-${i}`} className="flex-shrink-0 h-7 w-24 overflow-hidden flex items-center justify-center">
              <img
                src="/assets/border%20design.jpeg"
                alt="Sacred Horizontal Kolam Border"
                className="h-28 w-7 max-w-none transform rotate-90 object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
