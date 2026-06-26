import { Feature } from '../types';

export const facilities: Feature[] = [
  {
    id: 'wifi',
    title: 'Wi-Fi Grátis',
    description: 'Internet sem fios disponível em todo o hotel.',
    icon: 'wifi',
  },
  {
    id: 'restaurante',
    title: 'Restaurante',
    description: 'Clube Comodoro com gastronomia moçambicana e portuguesa.',
    icon: 'restaurant',
  },
  {
    id: 'piscina',
    title: 'Piscina Exterior',
    description: 'Piscina de água salgada com área para crianças.',
    icon: 'water',
  },
  {
    id: 'pequeno-almoco',
    title: 'Pequeno-almoço',
    description: 'Buffet matinal com produtos locais e internacionais.',
    icon: 'cafe',
  },
  {
    id: 'room-service',
    title: 'Serviço de Quarto',
    description: 'Refeições e bebidas servidas no conforto do seu quarto.',
    icon: 'bed',
  },
  {
    id: 'recepcao',
    title: 'Receção 24h',
    description: 'Atendimento disponível a qualquer hora do dia.',
    icon: 'time',
  },
  {
    id: 'lavandaria',
    title: 'Lavandaria',
    description: 'Serviço de lavagem e engomadoria mediante pedido.',
    icon: 'shirt',
  },
  {
    id: 'transfer',
    title: 'Transfer Aeroporto',
    description: 'Transporte desde o Aeroporto de Inhambane (INH).',
    icon: 'airplane',
  },
  {
    id: 'estacionamento',
    title: 'Estacionamento',
    description: 'Estacionamento seguro para hóspedes do hotel.',
    icon: 'car',
  },
];

export const homeHighlights: Feature[] = [
  {
    id: 'quartos',
    title: 'Quartos',
    description: '24 unidades com vista para a baía.',
    icon: 'bed',
  },
  {
    id: 'restaurante',
    title: 'Restaurante',
    description: 'Clube Comodoro sobre a lagoa.',
    icon: 'restaurant',
  },
  {
    id: 'piscina',
    title: 'Piscina',
    description: 'Relaxe com vista para o oceano.',
    icon: 'water',
  },
  {
    id: 'baia',
    title: 'Vista para a Baía',
    description: '270° de panorama sobre Inhambane.',
    icon: 'eye',
  },
];

export const hotelInfo = {
  name: 'Hotel Casa do Capitão',
  tagline: 'Hotel 4 estrelas na marginal da Baía de Inhambane',
  address: 'Avenida da Marginal, Inhambane, Moçambique',
  phone: '+258 29 320 001',
  email: 'reservas@hotelcasadocapitao.co.mz',
  whatsapp: '+258 84 320 0001',
  coordinates: {
    latitude: -23.8658,
    longitude: 35.3835,
  },
};

export const nearbyPlaces = [
  { name: 'Mercado de Inhambane', distance: '15 min a pé' },
  { name: 'Catedral de Nossa Senhora da Conceição', distance: '600 m' },
  { name: 'Museu de Inhambane', distance: '600 m' },
  { name: 'Mesquita Nova', distance: '500 m' },
  { name: 'Aeroporto de Inhambane (INH)', distance: '3,8 km' },
  { name: 'Praia da Barra', distance: '30 min de carro' },
];
