import { Room } from '../types';

/** Imagens representativas — substituir por fotos reais do hotel em produção */
const roomImages = {
  double:
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
  twin:
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
  apartment:
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
  suite:
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
};

export const rooms: Room[] = [
  {
    id: 'quarto-duplo',
    name: 'Quarto Duplo',
    shortDescription:
      'Quarto elegante com vista para a Baía de Inhambane, ar condicionado e casa de banho privativa.',
    description:
      'Os quartos duplos do Hotel Casa do Capitão combinam conforto moderno com o charme da antiga residência do capitão do porto. Cada unidade dispõe de cama de casal, ar condicionado, televisão por satélite, mini-bar (mediante pedido), Wi-Fi gratuito e casa de banho privativa com duche. Desfrute de uma vista privilegiada sobre a baía desde a sua janela ou varanda.',
    capacity: 2,
    amenities: [
      'Vista para a baía',
      'Ar condicionado',
      'TV por satélite',
      'Wi-Fi gratuito',
      'Casa de banho privativa',
      'Mini-bar (mediante pedido)',
      'Serviço de quarto',
    ],
    image: roomImages.double,
    gallery: [
      roomImages.double,
      'https://images.unsplash.com/photo-1611892440503-42a792e284d2?w=800&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80',
    ],
  },
  {
    id: 'quarto-twin',
    name: 'Quarto Twin',
    shortDescription:
      'Duas camas individuais, ideal para amigos ou colegas em viagem de negócios.',
    description:
      'O quarto twin oferece duas camas confortáveis num ambiente refinado com decoração em madeira e tecidos naturais. Equipado com ar condicionado, televisão por satélite, Wi-Fi e casa de banho privativa, é a escolha perfeita para quem prefere camas separadas sem abdicar do conforto de um hotel 4 estrelas com vista marítima.',
    capacity: 2,
    amenities: [
      'Duas camas individuais',
      'Vista para a baía',
      'Ar condicionado',
      'TV por satélite',
      'Wi-Fi gratuito',
      'Casa de banho privativa',
      'Secador de cabelo',
    ],
    image: roomImages.twin,
    gallery: [
      roomImages.twin,
      'https://images.unsplash.com/photo-1590071247000-0b0b0b0b0b0b?w=800&q=80',
      roomImages.double,
    ],
  },
  {
    id: 'apartamento-familiar',
    name: 'Apartamento Familiar',
    shortDescription:
      'Apartamento de dois quartos com kitchenette, perfeito para famílias ou estadias prolongadas.',
    description:
      'Os cinco apartamentos familiares do Casa do Capitão oferecem regime de auto-serviço com kitchenette equipada, dois quartos e casa de banho privativa. Com vista para a baía e acesso a todas as facilidades do hotel, são ideais para famílias que desejam espaço extra e flexibilidade durante a estadia em Inhambane.',
    capacity: 4,
    amenities: [
      'Dois quartos',
      'Kitchenette equipada',
      'Sala de estar',
      'Vista para a baía',
      'Ar condicionado',
      'Wi-Fi gratuito',
      'Casa de banho privativa',
      'Pátio exterior',
    ],
    image: roomImages.apartment,
    gallery: [
      roomImages.apartment,
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    ],
  },
  {
    id: 'suite-presidencial',
    name: 'Suite Presidencial',
    shortDescription:
      'A experiência mais exclusiva do hotel, com luxo, espaço e vista panorâmica de 270° sobre a baía.',
    description:
      'A Suite Presidencial representa o ápice da hospitalidade do Casa do Capitão. Num ambiente opulento e elegante, oferece espaço generoso, acabamentos de luxo e uma vista incomparável sobre a Baía de Inhambane. Pode ser preparada como suite de lua de mel, com todos os detalhes pensados para uma estadia memorável — desde o mini-bar ao serviço de quarto personalizado.',
    capacity: 2,
    amenities: [
      'Vista panorâmica 270°',
      'Sala de estar privada',
      'Cama king-size',
      'Mini-bar',
      'Ar condicionado',
      'TV por satélite',
      'Wi-Fi gratuito',
      'Casa de banho de luxo',
      'Serviço de quarto premium',
      'Cofre',
    ],
    image: roomImages.suite,
    gallery: [
      roomImages.suite,
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
      'https://images.unsplash.com/photo-1618773928121-c17342b42548?w=800&q=80',
    ],
  },
];

export const getRoomById = (id: string): Room | undefined =>
  rooms.find((room) => room.id === id);

export const getRoomNames = (): string[] => rooms.map((room) => room.name);
