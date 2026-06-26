export interface Room {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  capacity: number;
  amenities: string[];
  image: string;
  gallery: string[];
}

export type GalleryCategory =
  | 'hotel'
  | 'quartos'
  | 'restaurante'
  | 'piscina'
  | 'baia';

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  title: string;
  image: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface BookingRequest {
  fullName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: string;
  message?: string;
}

export interface ContactRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface HotelInfo {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
}
