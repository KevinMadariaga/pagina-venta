"use client";

import { Product } from '../../types/product';
import GalleryClient from './GalleryClient';

type Props = {
  product: Product;
};

export default function ProductGallery({ product }: Props) {
  const imgs = [...(product.images ?? [])];

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start max-w-6xl mx-auto">
        <div>
          <h2 className="text-3xl font-semibold mb-4 text-black">Descripción</h2>
          <p className="text-lg text-gray-800 leading-relaxed">{product.longDescription}</p>
        </div>

        <div>
          <GalleryClient images={imgs} name={product.name} />
        </div>
      </div>
    </section>
  );
}
