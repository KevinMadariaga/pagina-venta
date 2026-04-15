export type Product = {
  id: string;
  name: string;
  price: number;
  shortDescription: string;
  longDescription: string;
  images: string[];
  mainImage: string;
  phone?: string;
  email?: string;
  address?: string;
  locationQuery?: string; // used for embedding maps (e.g., "1600 Amphitheatre Parkway, Mountain View, CA")
};

