"use client";

import { useState } from 'react';
import Image from 'next/image';

type Props = {
  images: string[];
  alt?: string;
};

export default function Carousel({ images, alt = 'Imagen de producto' }: Props) {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  if (!images || images.length === 0) return null;

  return (
    <div className="w-full">
      <div className="relative w-full h-48 md:h-64 rounded overflow-hidden shadow">
        <Image
          src={images[index]}
          alt={`${alt} ${index + 1}`}
          fill
          style={{ objectFit: 'cover' }}
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>

      <div className="flex items-center justify-between mt-3">
        <button onClick={prev} aria-label="Anterior" className="px-3 py-1 border rounded">◀</button>
        <div className="flex gap-2 overflow-x-auto">
          {images.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setIndex(i)}
              className={`w-16 h-12 rounded overflow-hidden border ${i === index ? 'ring-2 ring-indigo-500' : ''}`}
              aria-label={`Ir a imagen ${i + 1}`}
            >
              <Image src={src} alt={`${alt} ${i + 1}`} width={96} height={72} style={{ objectFit: 'cover' }} />
            </button>
          ))}
        </div>
        <button onClick={next} aria-label="Siguiente" className="px-3 py-1 border rounded">▶</button>
      </div>
    </div>
  );
}
