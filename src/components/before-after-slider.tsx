'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  before: ImagePlaceholder;
  after: ImagePlaceholder;
  className?: string;
}

export function BeforeAfterSlider({ before, after, className }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <div className={cn("relative w-full aspect-video rounded-lg overflow-hidden group", className)}>
      <div className="relative w-full h-full">
        <Image
          src={before.imageUrl}
          alt={before.description}
          data-ai-hint={before.imageHint}
          fill
          className="object-cover select-none"
        />
        <div
          className="absolute inset-0 w-full h-full"
          style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
        >
          <Image
            src={after.imageUrl}
            alt={after.description}
            data-ai-hint={after.imageHint}
            fill
            className="object-cover select-none"
          />
        </div>

        {/* Labels */}
        <div className="absolute top-3 left-4 px-4 py-1 bg-black/50 text-white rounded-full text-sm font-bold pointer-events-none">BEFORE</div>
        <div className="absolute top-3 right-4 px-4 py-1 bg-black/50 text-white rounded-full text-sm font-bold pointer-events-none">AFTER</div>

        {/* Slider control */}
        <div
          className="absolute inset-y-0 w-1 bg-primary cursor-ew-resize"
          style={{ left: `calc(${sliderPosition}% - 2px)` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-lg">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={(e) => setSliderPosition(Number(e.target.value))}
        className="absolute inset-0 w-full h-full cursor-ew-resize opacity-0"
        aria-label="Before and after slider"
      />
    </div>
  );
}
