import { Product } from '../../types/product';

type Props = {
  product: Product;
};

export default function Contact({ product }: Props) {
  return (
    <section className="container mx-auto px-4 py-4">
      <h3 className="text-xl font-semibold mb-3 text-black">Contacto</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-3 border rounded">
          <strong>Teléfono</strong>
          <div className="text-gray-700">{product.phone ?? '—'}</div>
        </div>
        <div className="p-3 border rounded">
          <strong>Email</strong>
          <div className="text-gray-700">{product.email ?? '—'}</div>
        </div>
        <div className="p-3 border rounded">
          <strong>Dirección</strong>
          <div className="text-gray-700">{product.address ?? '—'}</div>
        </div>
      </div>
    </section>
  );
}
