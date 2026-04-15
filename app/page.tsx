import ProductInfo from './components/ProductInfo';
import ProductGallery from './components/ProductGallery';
import Divider from './components/Divider';
import BigImage from './components/BigImage';
import Map from './components/Map';
import Contact from './components/Contact';
import { Product } from '../types/product';

export default function Home() {
  const product: Product = {
    id: 'prod-001',
      name: 'POCO M7',
    price: 199.99,
    shortDescription: 'Chaqueta elegante, sostenible y resistente al agua.',
    longDescription: `El POCO M7 es un smartphone diseñado para ofrecer un excelente rendimiento a un precio accesible, ideal para usuarios que buscan potencia, batería duradera y una experiencia fluida en el día a día.

  Cuenta con una pantalla amplia y nítida que brinda una buena experiencia para ver contenido multimedia, navegar y jugar. Su procesador eficiente permite ejecutar aplicaciones sin problemas, incluso en tareas multitarea.`,
      images: [
        'https://i02.appmifile.com/mi-com-product/fly-birds/poco-m7/PC/m7-kv-product.jpg?f=webp',
        'https://i02.appmifile.com/mi-com-product/fly-birds/poco-m7/PC/2b5554e6ab54ef56957c9e893e71e622.jpg?f=webp',
        'https://i02.appmifile.com/mi-com-product/fly-birds/poco-m7/PC/92dc81fbe763122a273f52c4724fa1ee.jpg?f=webp',
        'https://i02.appmifile.com/mi-com-product/fly-birds/poco-m7/PC/bc87f79ebf764d37ca00b16e878abc67.jpg?f=webp',
      ],
      mainImage: 'https://media.falabella.com/falabellaCO/150185232_01/w=1200,h=1200,fit=pad',
    phone: '+57 3152989879',
    email: 'ventas@ejemplo.com',
    address: '123 Calle Principal, Ciudad Ejemplo',
    locationQuery: '123 Calle Principal, Ciudad Ejemplo',
  };

  return (
    <main>
      <section id="producto" className="bg-white">
        <ProductInfo product={product} />
      </section>

      <section id="descripcion" className="bg-gray-50">
        <ProductGallery product={product} />
      </section>

      <Divider />

      {/* sección 'destacada' removida para eliminar las imágenes encima de 'ubicacion' */}

      <section id="ubicacion" className="bg-gray-50">
        <Map lat={8.2399612} lng={-73.3487523} zoom={15} />
      </section>

      <section id="contacto" className="bg-white">
        <Contact product={product} />
      </section>
    </main>
  );
}
