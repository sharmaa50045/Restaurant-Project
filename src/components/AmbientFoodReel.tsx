import { useEffect, useState } from 'react';

interface AmbientFoodReelProps {
  slides: { src: string; alt: string }[];
  playing: boolean;
  intervalMs?: number;
  opacityClassName?: string;
  variant?: 'hero' | 'footer';
}

export function AmbientFoodReel({
  slides,
  playing,
  intervalMs = 5200,
  opacityClassName = 'opacity-60',
  variant = 'hero',
}: AmbientFoodReelProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!playing || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [playing, slides.length, intervalMs]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#141414] ${opacityClassName}`}
    >
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <img
            key={`${variant}-${slide.src}`}
            src={slide.src}
            alt=""
            loading={idx === 0 ? 'eager' : 'lazy'}
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover object-center contrast-[1.06] saturate-[1.05] will-change-[transform,opacity] ${
              isActive ? 'reel-slide-active' : 'reel-slide-inactive'
            }`}
            style={{
              animationPlayState: playing ? 'running' : 'paused',
            }}
          />
        );
      })}
    </div>
  );
}
