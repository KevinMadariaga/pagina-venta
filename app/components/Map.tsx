type Props = {
  query?: string; // address or place
  lat?: number;
  lng?: number;
  zoom?: number;
};

export default function Map({ query = 'New York, NY', lat, lng, zoom = 14 }: Props) {
  const src = lat !== undefined && lng !== undefined
    ? `https://www.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`
    : `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`;

  return (
    <section className="container mx-auto px-4 py-4">
      <h3 className="text-xl font-semibold mb-4">Ubicación</h3>
      <div className="w-full h-48 md:h-64 lg:h-80 rounded overflow-hidden shadow">
        <iframe
          title="map"
          src={src}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        />
      </div>
    </section>
  );
}
