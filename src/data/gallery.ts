import { GalleryItem, GalleryCategory } from '../types';

export const galleryCategories: { key: GalleryCategory; label: string }[] = [
  { key: 'hotel', label: 'Hotel' },
  { key: 'quartos', label: 'Quartos' },
  { key: 'restaurante', label: 'Restaurante' },
  { key: 'piscina', label: 'Piscina' },
  { key: 'baia', label: 'Baía' },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    category: 'hotel',
    title: 'Fachada do Hotel Casa do Capitão',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80',
  },
  {
    id: 'g2',
    category: 'hotel',
    title: 'Hall de entrada',
    image:
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80',
  },
  {
    id: 'g3',
    category: 'hotel',
    title: 'Terraço com vista para a baía',
    image:
      'https://images.unsplash.com/photo-1520250497591-112f2fc40a24?w=600&q=80',
  },
  {
    id: 'g4',
    category: 'quartos',
    title: 'Quarto duplo com vista mar',
    image:
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
  },
  {
    id: 'g5',
    category: 'quartos',
    title: 'Suite presidencial',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
  },
  {
    id: 'g6',
    category: 'quartos',
    title: 'Apartamento familiar',
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80',
  },
  {
    id: 'g7',
    category: 'restaurante',
    title: 'Restaurante Clube Comodoro',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
  },
  {
    id: 'g8',
    category: 'restaurante',
    title: 'Mariscos frescos',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80',
  },
  {
    id: 'g9',
    category: 'restaurante',
    title: 'Jantar à beira da lagoa',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
  },
  {
    id: 'g10',
    category: 'piscina',
    title: 'Piscina exterior',
    image:
      'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600&q=80',
  },
  {
    id: 'g11',
    category: 'piscina',
    title: 'Bar da piscina',
    image:
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80',
  },
  {
    id: 'g12',
    category: 'baia',
    title: 'Baía de Inhambane',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
  },
  {
    id: 'g13',
    category: 'baia',
    title: 'Pôr do sol na marginal',
    image:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
  },
  {
    id: 'g14',
    category: 'baia',
    title: 'Vista aérea da baía',
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80',
  },
];

export const getGalleryByCategory = (
  category: GalleryCategory | 'all',
): GalleryItem[] => {
  if (category === 'all') return galleryItems;
  return galleryItems.filter((item) => item.category === category);
};
