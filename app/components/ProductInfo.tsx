"use client";

import Image from 'next/image';
import { Product } from '../../types/product';
import { useEffect, useState } from 'react';

type Props = {
  product: Product;
};

export default function ProductInfo({ product }: Props) {
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    // read height only on client after mount to avoid hydration mismatch
    try {
      const raw = localStorage.getItem('imageHeight');
      setHeight(raw ? Number(raw) : 600);
    } catch {
      setHeight(600);
    }
  }, []);

  const containerClass = height === null ? 'h-64 md:h-[600px] relative rounded-lg bg-white p-4 shadow flex items-center justify-center' : 'relative rounded-lg bg-white p-4 shadow flex items-center justify-center';

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="flex justify-center">
        <div className="w-full md:w-3/4 lg:w-1/2">
          <h2 className="text-3xl md:text-5xl font-extrabold text-black tracking-tight text-center mb-4">{product.name}</h2>
          <div className={containerClass} style={height === null ? undefined : { height: `${height}px` }}>
            <Image
              src={product.mainImage}
              alt={product.name}
              fill
              loading="eager"
              style={{ objectFit: 'contain', objectPosition: 'center 65%' }}
              sizes="(min-width: 1024px) 50vw, 90vw"
            />
          </div>
          <div className="mt-4 flex justify-center">
            <button
              onClick={() => {
                const item = { id: product.id, name: product.name, price: product.price, image: product.mainImage };
                window.dispatchEvent(new CustomEvent('addToCart', { detail: { item } }));
                alert('Producto añadido al carrito');
              }}
              className="px-4 py-2 bg-indigo-600 text-white rounded-md"
            >
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
