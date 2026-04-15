"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';

type CartItem = {
  id: string;
  name: string;
  price: number;
  image?: string;
  qty?: number;
};

const STORAGE_KEY = 'cartItems';

function load(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

function save(items: CartItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

export default function Cart() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(load());

    const onAdd = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      const item: CartItem = detail?.item;
      if (!item) return;
      setItems((prev) => {
        const found = prev.find((p) => p.id === item.id);
        let next: CartItem[];
        if (found) {
          next = prev.map((p) => (p.id === item.id ? { ...p, qty: (p.qty || 1) + 1 } : p));
        } else {
          next = [...prev, { ...item, qty: item.qty ?? 1 }];
        }
        save(next);
        return next;
      });
    };

    const onToggle = () => setOpen((v) => !v);

    window.addEventListener('addToCart', onAdd as EventListener);
    window.addEventListener('toggleCart', onToggle as EventListener);
    return () => {
      window.removeEventListener('addToCart', onAdd as EventListener);
      window.removeEventListener('toggleCart', onToggle as EventListener);
    };
  }, []);

  const totalQty = items.reduce((s, i) => s + (i.qty || 0), 0);

  const remove = (id: string) => {
    const next = items.filter((i) => i.id !== id);
    setItems(next);
    save(next);
  };

  const clear = () => {
    setItems([]);
    save([]);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(true)}
        aria-label="Abrir carrito"
        className="relative px-3 py-1 border rounded text-sm"
      >
        Carrito
        {totalQty > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-2">{totalQty}</span>
        )}
      </button>

      {open && (
        <div className="fixed right-4 top-16 w-80 max-h-[70vh] bg-white shadow-lg border rounded p-4 overflow-auto z-50">
          <div className="flex items-center justify-between mb-3">
            <strong>Carrito</strong>
            <div className="flex items-center gap-2">
              <button onClick={() => setOpen(false)} className="text-sm text-gray-600">Cerrar</button>
              <button onClick={clear} className="text-sm text-red-600">Vaciar</button>
            </div>
          </div>

          {items.length === 0 && <div className="text-sm text-gray-600">El carrito está vacío.</div>}

          <ul className="space-y-3">
            {items.map((it) => (
              <li key={it.id} className="flex items-center gap-3">
                <div className="w-14 h-14 relative rounded overflow-hidden bg-gray-100">
                  {it.image && <Image src={it.image} alt={it.name} fill style={{ objectFit: 'cover' }} />}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{it.name}</div>
                  <div className="text-xs text-gray-500">Cantidad: {it.qty}</div>
                  <div className="text-sm font-semibold">${(it.price || 0).toFixed(2)}</div>
                </div>
                <button onClick={() => remove(it.id)} className="text-sm text-red-600">Eliminar</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
