"use client";

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

type Props = {
  images: string[];
  intervalMs?: number;
  name?: string;
};

export default function GalleryClient({ images: initialImages, intervalMs = 3000, name }: Props) {
  const images = initialImages || [];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<number | null>(null);

  useEffect(() => {
    if (images.length === 0) return;

    if (!paused) {
      ref.current = window.setInterval(() => {
        setIndex((i) => (i + 1) % images.length);
      }, intervalMs);
    }

    return () => {
      if (ref.current) window.clearInterval(ref.current);
      ref.current = null;
    };
  }, [images, paused, intervalMs]);

  useEffect(() => {
    // reset index if images change
    setIndex(0);
  }, [images.join('|')]);

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div>
      <h3 className="text-2xl font-semibold mb-2">Imágenes</h3>
      <div
        className="w-full h-64 md:h-80 relative rounded overflow-hidden bg-gray-100"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <Image
          src={images[index]}
          alt={`${name ?? 'Imagen'} ${index + 1}`}
          fill
          style={{ objectFit: 'cover', objectPosition: 'center 65%' }}
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>

      <div className="flex items-center justify-between mt-2">
        <div className="text-sm text-gray-600">{index + 1} / {images.length}</div>
        <div className="flex gap-2">
          {images.map((s, i) => (
            <button key={s} onClick={() => setIndex(i)} className={`w-8 h-8 rounded ${i === index ? 'ring-2 ring-indigo-500' : 'bg-gray-200'}`} aria-label={`Ver imagen ${i + 1}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
