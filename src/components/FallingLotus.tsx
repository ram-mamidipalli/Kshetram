import React, { useMemo } from 'react';

interface Petal {
  id: number;
  left: number; // Percentage from left (5% to 92%)
  size: number; // Width/Height in px (24px to 52px)
  duration: number; // Fall duration in seconds (7s to 14s)
  delay: number; // Animation delay in seconds (0s to 8s)
  blur: boolean;
}

export const FallingLotus: React.FC = () => {
  // Generate 18 unique falling lotus petals across the screen
  const petals = useMemo<Petal[]>(() => {
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: Math.floor(5 + (i * 91) / 18 + (Math.sin(i * 3) * 4)),
      size: Math.floor(24 + (i % 5) * 7),
      duration: Number((7 + (i % 6) * 1.4).toFixed(1)),
      delay: Number(((i * 0.5) % 6).toFixed(1)),
      blur: i % 4 === 0,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden" aria-hidden="true">
      {petals.map((petal) => (
        <img
          key={petal.id}
          src="/assets/lotus-photoroom.png"
          alt=""
          className={`animate-lotus-fall filter drop-shadow-md ${petal.blur ? 'blur-[0.5px]' : ''}`}
          style={{
            left: `${petal.left}%`,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
          }}
        />
      ))}
    </div>
  );
};
