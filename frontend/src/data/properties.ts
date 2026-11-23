export interface Property {
  id: number;
  title: string;
  price: string;
  priceValue: number;
  location: string;
  state?: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  tags: string[];
  featured?: boolean;
  description: string;
  gallery: string[];
  video: string;
  amenities: string[];
  yearBuilt: number;
  parking: number;
  tenure: string;
  status: string;
  neighborhood: string;
  videoPath?: string;
  mapLocation?: string;
}

export const properties: Property[] = [];
