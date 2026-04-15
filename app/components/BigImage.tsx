"use client";

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Product } from '../../types/product';

type Props = {
	product: Product;
	intervalMs?: number;
};

export default function BigImage({ product, intervalMs = 3500 }: Props) {
	const images = [product.mainImage, ...(product.images ?? [])].filter(Boolean) as string[];
	const [index, setIndex] = useState(0);
	const [paused, setPaused] = useState(false);
	const timerRef = useRef<number | null>(null);
	const [height, setHeight] = useState<number | null>(null);

	useEffect(() => {
		if (images.length === 0) return;
		if (paused) return;
		timerRef.current = window.setInterval(() => {
			setIndex((i) => (i + 1) % images.length);
		}, intervalMs);
		return () => {
			if (timerRef.current) window.clearInterval(timerRef.current);
		};
	}, [images.length, intervalMs, paused]);

	useEffect(() => {
		try {
			const raw = localStorage.getItem('imageHeight');
			setHeight(raw ? Number(raw) : 620);
		} catch {
			setHeight(620);
		}
	}, []);

	if (images.length === 0) return null;

	return (
		<section className="w-full">
			<div className="container mx-auto px-4 py-6">
				<div className="mx-auto max-w-4xl">
					<div
						className={height === null ? 'rounded-lg bg-white p-4 shadow h-64 md:h-[620px] relative flex items-center justify-center' : 'rounded-lg bg-white p-4 shadow relative flex items-center justify-center'}
						style={height === null ? undefined : { height: `${height}px` }}
						onMouseEnter={() => setPaused(true)}
						onMouseLeave={() => setPaused(false)}
					>
						<Image src={images[index]} alt={product.name} fill style={{ objectFit: 'contain', objectPosition: 'center 65%' }} sizes="(min-width: 1024px) 800px, 100vw" priority={false} />
						<div className="absolute left-4 bottom-4 bg-white/80 px-3 py-1 rounded text-sm text-gray-800">
							{index + 1} / {images.length}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
