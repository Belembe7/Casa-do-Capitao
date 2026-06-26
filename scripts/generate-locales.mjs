/**
 * Generates locale JSON files from embedded translations.
 * Run: node scripts/generate-locales.mjs
 */
import { writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const localesDir = join(__dirname, '../src/i18n/locales');
mkdirSync(localesDir, { recursive: true });

const pt = {
  common: {
    hotelName: 'Casa do Capitão',
    hotelFullName: 'Hotel Casa do Capitão',
    back: 'Voltar',
    success: 'Sucesso',
    warning: 'Atenção',
    error: 'Erro',
    guests: 'hóspedes',
    upTo: 'Até',
    capacity: 'Capacidade: até {{count}} hóspedes',
    openGoogleMaps: 'Abrir no Google Maps',
    bookNow: 'Reservar agora',
    viewRooms: 'Ver quartos',
    viewDetails: 'Ver detalhes',
    requestBooking: 'Solicitar reserva',
    sendMessage: 'Enviar mensagem',
    bookTable: 'Reservar mesa',
    selectLanguage: 'Selecionar idioma',
    searchLanguage: 'Pesquisar idioma...',
    description: 'Descrição',
    amenities: 'Comodidades',
    roomNotFound: 'Quarto não encontrado.',
    all: 'Todas',
  },
  tabs: { home: 'Início', rooms: 'Quartos', booking: 'Reservar', gallery: 'Galeria', contact: 'Contactos' },
  home: {
    starBadge: '★ 4 Estrelas',
    tagline: 'Hotel 4 estrelas na marginal da Baía de Inhambane',
    highlightsTitle: 'Destaques',
    highlightsSubtitle: 'Descubra o que torna o Casa do Capitão especial',
    historyTitle: 'História Marítima',
    historySubtitle: 'Da casa do capitão do porto ao hotel de referência',
    historyText: 'O Hotel Casa do Capitão ocupa a antiga residência do capitão do porto de Inhambane, numa localização exclusiva na marginal da baía. Construído em 2010 sobre este património histórico, o hotel combina a arquitetura colonial e rústica da vila com hospitalidade internacional de luxo. Com vista panorâmica de 270° sobre a Baía de Inhambane, evoca a era marítima da província enquanto oferece todo o conforto moderno.',
    exploreTitle: 'Explore o Hotel',
    exploreSubtitle: 'Conheça todas as experiências que preparamos para si',
    exploreAbout: 'Sobre o Hotel',
    exploreRestaurant: 'Restaurante',
    exploreFacilities: 'Facilidades',
    exploreLocation: 'Localização',
    explorePolicies: 'Políticas',
  },
  about: {
    title: 'Sobre o Hotel',
    sectionTitle: 'Hotel Casa do Capitão',
    sectionSubtitle: 'Luxo, história e hospitalidade em Inhambane',
    p1: 'Bem-vindo ao Hotel Casa do Capitão, referência em hospitalidade na província de Inhambane, sul de Moçambique. Situado a cerca de 465 km ao norte de Maputo, o hotel goza de uma localização exclusiva na antiga residência do capitão do porto, entre a arquitetura colonial e rústica da vila histórica.',
    p2: 'A área de Inhambane oferece uma fascinante mistura de influências portuguesas antigas com a cultura muçulmana local. O hotel reflete esta herança marítima e colonial, evocando a era dos navegadores e do comércio portuário, enquanto oferece conforto e serviço de padrão internacional.',
    highlightTitle: 'Restaurante Clube Comodoro',
    highlightText: 'O nosso restaurante estende-se sobre a lagoa e oferece uma experiência gastronómica de classe mundial. Desde mariscos frescos e grelhados à inspiração portuguesa, até buffets tradicionalmente decorados — o Clube Comodoro é um destino por si só.',
    p3: 'Com 24 quartos primorosamente decorados com tecidos naturais e madeira, vista panorâmica de 270° sobre a Baía de Inhambane e facilidades para conferências de até 300 pessoas, o Casa do Capitão é o ponto de partida ideal para explorar a costa moçambicana, mergulho em Tofo e Barra, e a rica cultura da região.',
  },
  rooms: {
    title: 'Quartos',
    subtitle: '24 unidades com vista para a baía',
    sectionTitle: 'Acomodações',
    sectionSubtitle: 'Escolha o quarto ideal para a sua estadia em Inhambane',
    intro: 'O hotel dispõe de 19 quartos duplos, 5 apartamentos familiares e uma suite presidencial, todos com casa de banho privativa e vista para a Baía de Inhambane.',
    roomTitle: 'Quarto',
  },
  booking: {
    title: 'Reservar',
    subtitle: 'Solicite a sua estadia',
    sectionTitle: 'Pedido de Reserva',
    sectionSubtitle: 'Preencha o formulário e entraremos em contacto para confirmar',
    fullName: 'Nome completo',
    fullNamePlaceholder: 'Ex: João Silva',
    email: 'Email',
    emailPlaceholder: 'exemplo@email.com',
    phone: 'Telefone / WhatsApp',
    phonePlaceholder: '+258 84 XXX XXXX',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    datePlaceholder: 'DD/MM/AAAA',
    guests: 'Número de hóspedes',
    guestsPlaceholder: '2',
    roomType: 'Tipo de quarto',
    roomTypePlaceholder: 'Selecione o tipo de quarto',
    message: 'Mensagem (opcional)',
    messagePlaceholder: 'Pedidos especiais, horário de chegada...',
    submit: 'Enviar pedido de reserva',
    successMessage: 'Pedido de reserva enviado com sucesso',
    errorMessage: 'Não foi possível enviar o pedido. Tente novamente.',
    validation: {
      fullName: 'Indique o nome completo.',
      email: 'Indique um email válido.',
      phone: 'Indique o telefone ou WhatsApp.',
      checkIn: 'Indique a data de check-in.',
      checkOut: 'Indique a data de check-out.',
      guests: 'Indique o número de hóspedes.',
      roomType: 'Selecione o tipo de quarto.',
    },
  },
  gallery: {
    title: 'Galeria',
    subtitle: 'Imagens do hotel e arredores',
    sectionTitle: 'Galeria de Imagens',
    sectionSubtitle: 'Explore o Casa do Capitão em fotografias',
    categories: { hotel: 'Hotel', quartos: 'Quartos', restaurante: 'Restaurante', piscina: 'Piscina', baia: 'Baía' },
    items: {
      g1: 'Fachada do Hotel Casa do Capitão', g2: 'Hall de entrada', g3: 'Terraço com vista para a baía',
      g4: 'Quarto duplo com vista mar', g5: 'Suite presidencial', g6: 'Apartamento familiar',
      g7: 'Restaurante Clube Comodoro', g8: 'Mariscos frescos', g9: 'Jantar à beira da lagoa',
      g10: 'Piscina exterior', g11: 'Bar da piscina', g12: 'Baía de Inhambane',
      g13: 'Pôr do sol na marginal', g14: 'Vista aérea da baía',
    },
  },
  contact: {
    title: 'Contactos',
    subtitle: 'Estamos à sua disposição',
    sectionTitle: 'Fale Connosco',
    sectionSubtitle: 'Reservas, eventos ou informações gerais',
    phone: 'Telefone',
    email: 'Email',
    whatsapp: 'WhatsApp',
    location: 'Localização',
    whatsappMessage: 'Olá, gostaria de informações sobre o Hotel Casa do Capitão.',
    formTitle: 'Formulário de Contacto',
    formSubtitle: 'Envie-nos a sua mensagem',
    name: 'Nome',
    namePlaceholder: 'O seu nome',
    subject: 'Assunto',
    subjectPlaceholder: 'Assunto da mensagem',
    message: 'Mensagem',
    messagePlaceholder: 'Escreva a sua mensagem...',
    successMessage: 'Mensagem enviada com sucesso. Entraremos em contacto em breve.',
    errorMessage: 'Não foi possível enviar a mensagem.',
    validation: {
      name: 'Indique o seu nome.',
      email: 'Indique um email válido.',
      subject: 'Indique o assunto.',
      message: 'Escreva a sua mensagem.',
    },
  },
  restaurant: {
    title: 'Restaurante',
    subtitle: 'Clube Comodoro',
    sectionTitle: 'Clube Comodoro',
    sectionSubtitle: 'Gastronomia sobre a lagoa',
    p1: 'O Restaurante Clube Comodoro é a joia gastronómica do Hotel Casa do Capitão. Estendendo-se sobre a lagoa de Inhambane, oferece uma experiência única onde os sabores são realçados pela brisa do oceano e vistas panorâmicas sobre a baía.',
    p2: 'A nossa cozinha combina a tradição culinária moçambicana com influências portuguesas, privilegiando produtos locais — especialmente o marisco fresco pescado nas águas da região. O espaço acolhe desde pequenos jantares românticos a grandes eventos e banquetes de conferência.',
    menuTitle: 'Destaques do Menu',
    menu: ['Mariscos frescos da Baía de Inhambane', 'Grelhados à portuguesa', 'Pratos típicos moçambicanos', 'Buffets para eventos e conferências', 'Jantar al fresco junto à piscina', 'Carta de vinhos internacional'],
    hours: 'Pequeno-almoço: 07:00 – 10:00\nAlmoço: 12:00 – 15:00\nJantar: 18:30 – 22:00',
  },
  facilities: {
    title: 'Facilidades',
    subtitle: 'Tudo para uma estadia confortável',
    sectionTitle: 'Serviços e Instalações',
    sectionSubtitle: 'Comodidades disponíveis para todos os hóspedes',
    intro: 'O Hotel Casa do Capitão oferece soluções modernas de hospitalidade num ambiente histórico. Desde o pequeno-almoço até ao transfer do aeroporto, pensámos em cada detalhe da sua estadia.',
  },
  location: {
    title: 'Localização',
    sectionTitle: 'Onde Estamos',
    sectionSubtitle: 'Na marginal da Baía de Inhambane',
    p1: 'O Hotel Casa do Capitão situa-se na marginal da Baía de Inhambane, a poucos minutos a pé do centro histórico da cidade. A baía, com as suas águas calmas e rica vida marinha, é um dos destinos de mergulho e observação de golfinhos mais procurados de Moçambique.',
    p2: 'A apenas 3,8 km do Aeroporto de Inhambane (INH), com ligações aéreas diárias de Maputo e Joanesburgo, o hotel é facilmente acessível tanto de carro (cerca de 5 horas desde Maputo) como de avião.',
    nearbyTitle: 'Pontos Próximos',
    places: {
      market: { name: 'Mercado de Inhambane', distance: '15 min a pé' },
      cathedral: { name: 'Catedral de Nossa Senhora da Conceição', distance: '600 m' },
      museum: { name: 'Museu de Inhambane', distance: '600 m' },
      mosque: { name: 'Mesquita Nova', distance: '500 m' },
      airport: { name: 'Aeroporto de Inhambane (INH)', distance: '3,8 km' },
      beach: { name: 'Praia da Barra', distance: '30 min de carro' },
    },
  },
  policies: {
    title: 'Políticas',
    subtitle: 'Informações importantes',
    sectionTitle: 'Políticas do Hotel',
    sectionSubtitle: 'Condições gerais de estadia',
    items: {
      checkin: { title: 'Check-in / Check-out', content: 'Check-in a partir das 14:00. Check-out até às 11:00. Early check-in e late check-out sujeitos a disponibilidade.' },
      cancellation: { title: 'Cancelamento', content: 'Cancelamentos até 48 horas antes da data de chegada são gratuitos. Cancelamentos tardios ou no-show podem ser cobrados conforme a tarifa reservada.' },
      children: { title: 'Crianças', content: 'Crianças até 5 anos alojam gratuitamente quando utilizam camas existentes. Berços disponíveis mediante pedido.' },
      pets: { title: 'Animais', content: 'Animais de estimação não são permitidos no hotel, com exceção de animais de assistência devidamente identificados.' },
      payment: { title: 'Pagamento', content: 'Aceitamos Visa, Mastercard e pagamentos em metical (MZN). Depósito pode ser solicitado para reservas de grupos ou eventos.' },
      privacy: { title: 'Privacidade', content: 'Os dados pessoais recolhidos são utilizados exclusivamente para processamento de reservas e comunicação com hóspedes, em conformidade com a legislação moçambicana.' },
    },
  },
  highlights: {
    quartos: { title: 'Quartos', description: '24 unidades com vista para a baía.' },
    restaurante: { title: 'Restaurante', description: 'Clube Comodoro sobre a lagoa.' },
    piscina: { title: 'Piscina', description: 'Relaxe com vista para o oceano.' },
    baia: { title: 'Vista para a Baía', description: '270° de panorama sobre Inhambane.' },
  },
  facilitiesList: {
    wifi: { title: 'Wi-Fi Grátis', description: 'Internet sem fios disponível em todo o hotel.' },
    restaurante: { title: 'Restaurante', description: 'Clube Comodoro com gastronomia moçambicana e portuguesa.' },
    piscina: { title: 'Piscina Exterior', description: 'Piscina de água salgada com área para crianças.' },
    'pequeno-almoco': { title: 'Pequeno-almoço', description: 'Buffet matinal com produtos locais e internacionais.' },
    'room-service': { title: 'Serviço de Quarto', description: 'Refeições e bebidas servidas no conforto do seu quarto.' },
    recepcao: { title: 'Receção 24h', description: 'Atendimento disponível a qualquer hora do dia.' },
    lavandaria: { title: 'Lavandaria', description: 'Serviço de lavagem e engomadoria mediante pedido.' },
    transfer: { title: 'Transfer Aeroporto', description: 'Transporte desde o Aeroporto de Inhambane (INH).' },
    estacionamento: { title: 'Estacionamento', description: 'Estacionamento seguro para hóspedes do hotel.' },
  },
  roomTypes: {
    'quarto-duplo': {
      name: 'Quarto Duplo',
      shortDescription: 'Quarto elegante com vista para a Baía de Inhambane, ar condicionado e casa de banho privativa.',
      description: 'Os quartos duplos do Hotel Casa do Capitão combinam conforto moderno com o charme da antiga residência do capitão do porto. Cada unidade dispõe de cama de casal, ar condicionado, televisão por satélite, mini-bar (mediante pedido), Wi-Fi gratuito e casa de banho privativa com duche. Desfrute de uma vista privilegiada sobre a baía desde a sua janela ou varanda.',
      amenities: ['Vista para a baía', 'Ar condicionado', 'TV por satélite', 'Wi-Fi gratuito', 'Casa de banho privativa', 'Mini-bar (mediante pedido)', 'Serviço de quarto'],
    },
    'quarto-twin': {
      name: 'Quarto Twin',
      shortDescription: 'Duas camas individuais, ideal para amigos ou colegas em viagem de negócios.',
      description: 'O quarto twin oferece duas camas confortáveis num ambiente refinado com decoração em madeira e tecidos naturais. Equipado com ar condicionado, televisão por satélite, Wi-Fi e casa de banho privativa, é a escolha perfeita para quem prefere camas separadas sem abdicar do conforto de um hotel 4 estrelas com vista marítima.',
      amenities: ['Duas camas individuais', 'Vista para a baía', 'Ar condicionado', 'TV por satélite', 'Wi-Fi gratuito', 'Casa de banho privativa', 'Secador de cabelo'],
    },
    'apartamento-familiar': {
      name: 'Apartamento Familiar',
      shortDescription: 'Apartamento de dois quartos com kitchenette, perfeito para famílias ou estadias prolongadas.',
      description: 'Os cinco apartamentos familiares do Casa do Capitão oferecem regime de auto-serviço com kitchenette equipada, dois quartos e casa de banho privativa. Com vista para a baía e acesso a todas as facilidades do hotel, são ideais para famílias que desejam espaço extra e flexibilidade durante a estadia em Inhambane.',
      amenities: ['Dois quartos', 'Kitchenette equipada', 'Sala de estar', 'Vista para a baía', 'Ar condicionado', 'Wi-Fi gratuito', 'Casa de banho privativa', 'Pátio exterior'],
    },
    'suite-presidencial': {
      name: 'Suite Presidencial',
      shortDescription: 'A experiência mais exclusiva do hotel, com luxo, espaço e vista panorâmica de 270° sobre a baía.',
      description: 'A Suite Presidencial representa o ápice da hospitalidade do Casa do Capitão. Num ambiente opulento e elegante, oferece espaço generoso, acabamentos de luxo e uma vista incomparável sobre a Baía de Inhambane. Pode ser preparada como suite de lua de mel, com todos os detalhes pensados para uma estadia memorável — desde o mini-bar ao serviço de quarto personalizado.',
      amenities: ['Vista panorâmica 270°', 'Sala de estar privada', 'Cama king-size', 'Mini-bar', 'Ar condicionado', 'TV por satélite', 'Wi-Fi gratuito', 'Casa de banho de luxo', 'Serviço de quarto premium', 'Cofre'],
    },
  },
};

// Translations for all other languages (abbreviated structure - full content)
const translations = {
  en: {
    common: { hotelName: 'Casa do Capitão', hotelFullName: 'Hotel Casa do Capitão', back: 'Back', success: 'Success', warning: 'Attention', error: 'Error', guests: 'guests', upTo: 'Up to', capacity: 'Capacity: up to {{count}} guests', openGoogleMaps: 'Open in Google Maps', bookNow: 'Book now', viewRooms: 'View rooms', viewDetails: 'View details', requestBooking: 'Request booking', sendMessage: 'Send message', bookTable: 'Reserve a table', selectLanguage: 'Select language', searchLanguage: 'Search language...', description: 'Description', amenities: 'Amenities', roomNotFound: 'Room not found.', all: 'All' },
    tabs: { home: 'Home', rooms: 'Rooms', booking: 'Book', gallery: 'Gallery', contact: 'Contact' },
    home: { starBadge: '★ 4 Stars', tagline: '4-star hotel on the Inhambane Bay waterfront', highlightsTitle: 'Highlights', highlightsSubtitle: 'Discover what makes Casa do Capitão special', historyTitle: 'Maritime History', historySubtitle: 'From the harbour captain\'s house to a landmark hotel', historyText: 'Hotel Casa do Capitão occupies the former residence of the harbour captain of Inhambane, in an exclusive location on the bay waterfront. Built in 2010 on this historic heritage, the hotel combines the colonial and rustic architecture of the village with international luxury hospitality. With a 270° panoramic view over Inhambane Bay, it evokes the province\'s maritime era while offering all modern comforts.', exploreTitle: 'Explore the Hotel', exploreSubtitle: 'Discover all the experiences we have prepared for you', exploreAbout: 'About the Hotel', exploreRestaurant: 'Restaurant', exploreFacilities: 'Facilities', exploreLocation: 'Location', explorePolicies: 'Policies' },
    about: { title: 'About the Hotel', sectionTitle: 'Hotel Casa do Capitão', sectionSubtitle: 'Luxury, history and hospitality in Inhambane', p1: 'Welcome to Hotel Casa do Capitão, a benchmark in hospitality in Inhambane province, southern Mozambique. Located about 465 km north of Maputo, the hotel enjoys an exclusive location in the former harbour captain\'s residence, amid the colonial and rustic architecture of the historic village.', p2: 'The Inhambane area offers a fascinating blend of old Portuguese influences with local Muslim culture. The hotel reflects this maritime and colonial heritage, evoking the era of navigators and port trade, while offering comfort and service of international standard.', highlightTitle: 'Clube Comodoro Restaurant', highlightText: 'Our restaurant extends over the lagoon and offers a world-class dining experience. From fresh seafood and Portuguese-inspired grills to traditionally decorated buffets — Clube Comodoro is a destination in itself.', p3: 'With 24 exquisitely decorated rooms with natural fabrics and wood, a 270° panoramic view over Inhambane Bay and facilities for conferences of up to 300 people, Casa do Capitão is the ideal starting point to explore the Mozambican coast, diving in Tofo and Barra, and the rich culture of the region.' },
    rooms: { title: 'Rooms', subtitle: '24 units with bay views', sectionTitle: 'Accommodations', sectionSubtitle: 'Choose the ideal room for your stay in Inhambane', intro: 'The hotel has 19 double rooms, 5 family apartments and a presidential suite, all with private bathrooms and views of Inhambane Bay.', roomTitle: 'Room' },
    booking: { title: 'Book', subtitle: 'Request your stay', sectionTitle: 'Booking Request', sectionSubtitle: 'Fill in the form and we will contact you to confirm', fullName: 'Full name', fullNamePlaceholder: 'E.g.: John Smith', email: 'Email', emailPlaceholder: 'example@email.com', phone: 'Phone / WhatsApp', phonePlaceholder: '+258 84 XXX XXXX', checkIn: 'Check-in', checkOut: 'Check-out', datePlaceholder: 'DD/MM/YYYY', guests: 'Number of guests', guestsPlaceholder: '2', roomType: 'Room type', roomTypePlaceholder: 'Select room type', message: 'Message (optional)', messagePlaceholder: 'Special requests, arrival time...', submit: 'Submit booking request', successMessage: 'Booking request sent successfully', errorMessage: 'Could not send the request. Please try again.', validation: { fullName: 'Please enter your full name.', email: 'Please enter a valid email.', phone: 'Please enter your phone or WhatsApp.', checkIn: 'Please enter check-in date.', checkOut: 'Please enter check-out date.', guests: 'Please enter number of guests.', roomType: 'Please select a room type.' } },
    gallery: { title: 'Gallery', subtitle: 'Hotel and surroundings images', sectionTitle: 'Image Gallery', sectionSubtitle: 'Explore Casa do Capitão in photographs', categories: { hotel: 'Hotel', quartos: 'Rooms', restaurante: 'Restaurant', piscina: 'Pool', baia: 'Bay' }, items: { g1: 'Hotel Casa do Capitão facade', g2: 'Entrance hall', g3: 'Terrace with bay view', g4: 'Double room with sea view', g5: 'Presidential suite', g6: 'Family apartment', g7: 'Clube Comodoro Restaurant', g8: 'Fresh seafood', g9: 'Dinner by the lagoon', g10: 'Outdoor pool', g11: 'Pool bar', g12: 'Inhambane Bay', g13: 'Sunset on the waterfront', g14: 'Aerial view of the bay' } },
    contact: { title: 'Contact', subtitle: 'We are at your service', sectionTitle: 'Get in Touch', sectionSubtitle: 'Reservations, events or general information', phone: 'Phone', email: 'Email', whatsapp: 'WhatsApp', location: 'Location', whatsappMessage: 'Hello, I would like information about Hotel Casa do Capitão.', formTitle: 'Contact Form', formSubtitle: 'Send us your message', name: 'Name', namePlaceholder: 'Your name', subject: 'Subject', subjectPlaceholder: 'Message subject', message: 'Message', messagePlaceholder: 'Write your message...', successMessage: 'Message sent successfully. We will contact you shortly.', errorMessage: 'Could not send the message.', validation: { name: 'Please enter your name.', email: 'Please enter a valid email.', subject: 'Please enter a subject.', message: 'Please write your message.' } },
    restaurant: { title: 'Restaurant', subtitle: 'Clube Comodoro', sectionTitle: 'Clube Comodoro', sectionSubtitle: 'Dining over the lagoon', p1: 'Clube Comodoro Restaurant is the gastronomic jewel of Hotel Casa do Capitão. Extending over the Inhambane lagoon, it offers a unique experience where flavours are enhanced by the ocean breeze and panoramic views over the bay.', p2: 'Our kitchen combines Mozambican culinary tradition with Portuguese influences, favouring local products — especially fresh seafood caught in the region\'s waters. The space welcomes everything from intimate romantic dinners to large events and conference banquets.', menuTitle: 'Menu Highlights', menu: ['Fresh seafood from Inhambane Bay', 'Portuguese-style grills', 'Typical Mozambican dishes', 'Buffets for events and conferences', 'Al fresco dining by the pool', 'International wine list'], hours: 'Breakfast: 07:00 – 10:00\nLunch: 12:00 – 15:00\nDinner: 18:30 – 22:00' },
    facilities: { title: 'Facilities', subtitle: 'Everything for a comfortable stay', sectionTitle: 'Services & Facilities', sectionSubtitle: 'Amenities available to all guests', intro: 'Hotel Casa do Capitão offers modern hospitality solutions in a historic setting. From breakfast to airport transfer, we have thought of every detail of your stay.' },
    location: { title: 'Location', sectionTitle: 'Where We Are', sectionSubtitle: 'On the Inhambane Bay waterfront', p1: 'Hotel Casa do Capitão is located on the Inhambane Bay waterfront, a few minutes\' walk from the historic city centre. The bay, with its calm waters and rich marine life, is one of Mozambique\'s most sought-after diving and dolphin-watching destinations.', p2: 'Just 3.8 km from Inhambane Airport (INH), with daily flights from Maputo and Johannesburg, the hotel is easily accessible by car (about 5 hours from Maputo) or by plane.', nearbyTitle: 'Nearby Places', places: { market: { name: 'Inhambane Market', distance: '15 min walk' }, cathedral: { name: 'Cathedral of Our Lady of Conception', distance: '600 m' }, museum: { name: 'Inhambane Museum', distance: '600 m' }, mosque: { name: 'New Mosque', distance: '500 m' }, airport: { name: 'Inhambane Airport (INH)', distance: '3.8 km' }, beach: { name: 'Barra Beach', distance: '30 min drive' } } },
    policies: { title: 'Policies', subtitle: 'Important information', sectionTitle: 'Hotel Policies', sectionSubtitle: 'General stay conditions', items: { checkin: { title: 'Check-in / Check-out', content: 'Check-in from 14:00. Check-out until 11:00. Early check-in and late check-out subject to availability.' }, cancellation: { title: 'Cancellation', content: 'Cancellations up to 48 hours before arrival date are free. Late cancellations or no-show may be charged according to the reserved rate.' }, children: { title: 'Children', content: 'Children up to 5 years stay free when using existing beds. Cots available on request.' }, pets: { title: 'Pets', content: 'Pets are not allowed in the hotel, except for duly identified assistance animals.' }, payment: { title: 'Payment', content: 'We accept Visa, Mastercard and payments in metical (MZN). Deposit may be required for group or event bookings.' }, privacy: { title: 'Privacy', content: 'Personal data collected is used exclusively for processing reservations and communicating with guests, in compliance with Mozambican legislation.' } } },
    highlights: { quartos: { title: 'Rooms', description: '24 units with bay views.' }, restaurante: { title: 'Restaurant', description: 'Clube Comodoro over the lagoon.' }, piscina: { title: 'Pool', description: 'Relax with ocean views.' }, baia: { title: 'Bay View', description: '270° panorama over Inhambane.' } },
    facilitiesList: { wifi: { title: 'Free Wi-Fi', description: 'Wireless internet available throughout the hotel.' }, restaurante: { title: 'Restaurant', description: 'Clube Comodoro with Mozambican and Portuguese cuisine.' }, piscina: { title: 'Outdoor Pool', description: 'Saltwater pool with children\'s area.' }, 'pequeno-almoco': { title: 'Breakfast', description: 'Morning buffet with local and international products.' }, 'room-service': { title: 'Room Service', description: 'Meals and drinks served in the comfort of your room.' }, recepcao: { title: '24h Reception', description: 'Service available at any time of day.' }, lavandaria: { title: 'Laundry', description: 'Washing and ironing service on request.' }, transfer: { title: 'Airport Transfer', description: 'Transport from Inhambane Airport (INH).' }, estacionamento: { title: 'Parking', description: 'Secure parking for hotel guests.' } },
    roomTypes: { 'quarto-duplo': { name: 'Double Room', shortDescription: 'Elegant room with view of Inhambane Bay, air conditioning and private bathroom.', description: 'The double rooms at Hotel Casa do Capitão combine modern comfort with the charm of the former harbour captain\'s residence. Each unit has a double bed, air conditioning, satellite TV, mini-bar (on request), free Wi-Fi and a private bathroom with shower. Enjoy a privileged view of the bay from your window or balcony.', amenities: ['Bay view', 'Air conditioning', 'Satellite TV', 'Free Wi-Fi', 'Private bathroom', 'Mini-bar (on request)', 'Room service'] }, 'quarto-twin': { name: 'Twin Room', shortDescription: 'Two single beds, ideal for friends or business colleagues.', description: 'The twin room offers two comfortable beds in a refined setting with wood décor and natural fabrics. Equipped with air conditioning, satellite TV, Wi-Fi and private bathroom, it is the perfect choice for those who prefer separate beds without giving up the comfort of a 4-star hotel with maritime views.', amenities: ['Two single beds', 'Bay view', 'Air conditioning', 'Satellite TV', 'Free Wi-Fi', 'Private bathroom', 'Hair dryer'] }, 'apartamento-familiar': { name: 'Family Apartment', shortDescription: 'Two-bedroom apartment with kitchenette, perfect for families or extended stays.', description: 'The five family apartments at Casa do Capitão offer self-catering with equipped kitchenette, two bedrooms and private bathroom. With bay views and access to all hotel facilities, they are ideal for families wanting extra space and flexibility during their stay in Inhambane.', amenities: ['Two bedrooms', 'Equipped kitchenette', 'Living room', 'Bay view', 'Air conditioning', 'Free Wi-Fi', 'Private bathroom', 'Outdoor patio'] }, 'suite-presidencial': { name: 'Presidential Suite', shortDescription: 'The most exclusive hotel experience, with luxury, space and 270° panoramic bay view.', description: 'The Presidential Suite represents the pinnacle of Casa do Capitão hospitality. In an opulent and elegant setting, it offers generous space, luxury finishes and an incomparable view over Inhambane Bay. It can be prepared as a honeymoon suite, with every detail designed for a memorable stay — from the mini-bar to personalised room service.', amenities: ['270° panoramic view', 'Private living room', 'King-size bed', 'Mini-bar', 'Air conditioning', 'Satellite TV', 'Free Wi-Fi', 'Luxury bathroom', 'Premium room service', 'Safe'] } },
  },
};

// Deep merge helper - for langs without full translation, fall back to en then pt
function deepMerge(target, source) {
  const result = { ...target };
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(result[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
}

// Machine-style translations for remaining languages (key sections)
const langOverrides = {
  es: { common: { back: 'Volver', success: 'Éxito', warning: 'Atención', error: 'Error', bookNow: 'Reservar ahora', viewRooms: 'Ver habitaciones', viewDetails: 'Ver detalles', requestBooking: 'Solicitar reserva', sendMessage: 'Enviar mensaje', bookTable: 'Reservar mesa', selectLanguage: 'Seleccionar idioma', searchLanguage: 'Buscar idioma...', openGoogleMaps: 'Abrir en Google Maps', all: 'Todas' }, tabs: { home: 'Inicio', rooms: 'Habitaciones', booking: 'Reservar', gallery: 'Galería', contact: 'Contacto' }, home: { starBadge: '★ 4 Estrellas', tagline: 'Hotel 4 estrellas en el paseo marítimo de la Bahía de Inhambane', highlightsTitle: 'Destacados', highlightsSubtitle: 'Descubra lo que hace especial a Casa do Capitão', historyTitle: 'Historia Marítima', historySubtitle: 'De la casa del capitán del puerto al hotel de referencia', exploreTitle: 'Explore el Hotel', exploreSubtitle: 'Conozca todas las experiencias que preparamos para usted', exploreAbout: 'Sobre el Hotel', exploreRestaurant: 'Restaurante', exploreFacilities: 'Instalaciones', exploreLocation: 'Ubicación', explorePolicies: 'Políticas' }, rooms: { title: 'Habitaciones', subtitle: '24 unidades con vista a la bahía', sectionTitle: 'Alojamientos', sectionSubtitle: 'Elija la habitación ideal para su estancia en Inhambane' }, booking: { title: 'Reservar', subtitle: 'Solicite su estancia', sectionTitle: 'Solicitud de Reserva', submit: 'Enviar solicitud de reserva', successMessage: 'Solicitud de reserva enviada con éxito' }, gallery: { title: 'Galería', subtitle: 'Imágenes del hotel y alrededores', sectionTitle: 'Galería de Imágenes', categories: { hotel: 'Hotel', quartos: 'Habitaciones', restaurante: 'Restaurante', piscina: 'Piscina', baia: 'Bahía' } }, contact: { title: 'Contacto', subtitle: 'Estamos a su disposición', sectionTitle: 'Contáctenos', formTitle: 'Formulario de Contacto', sendMessage: 'Enviar mensaje' }, restaurant: { title: 'Restaurante', menuTitle: 'Destacados del Menú' }, facilities: { title: 'Instalaciones', sectionTitle: 'Servicios e Instalaciones' }, location: { title: 'Ubicación', sectionTitle: 'Dónde Estamos', nearbyTitle: 'Lugares Cercanos' }, policies: { title: 'Políticas', sectionTitle: 'Políticas del Hotel' } },
  fr: { common: { back: 'Retour', success: 'Succès', warning: 'Attention', error: 'Erreur', bookNow: 'Réserver maintenant', viewRooms: 'Voir les chambres', viewDetails: 'Voir les détails', requestBooking: 'Demander une réservation', sendMessage: 'Envoyer le message', bookTable: 'Réserver une table', selectLanguage: 'Choisir la langue', searchLanguage: 'Rechercher une langue...', openGoogleMaps: 'Ouvrir dans Google Maps', all: 'Toutes' }, tabs: { home: 'Accueil', rooms: 'Chambres', booking: 'Réserver', gallery: 'Galerie', contact: 'Contact' }, home: { starBadge: '★ 4 Étoiles', tagline: 'Hôtel 4 étoiles sur le front de mer de la baie d\'Inhambane', highlightsTitle: 'Points forts', historyTitle: 'Histoire Maritime', exploreTitle: 'Explorez l\'Hôtel', exploreAbout: 'À propos', exploreRestaurant: 'Restaurant', exploreFacilities: 'Installations', exploreLocation: 'Emplacement', explorePolicies: 'Politiques' }, rooms: { title: 'Chambres', sectionTitle: 'Hébergements' }, booking: { title: 'Réserver', sectionTitle: 'Demande de Réservation', submit: 'Envoyer la demande de réservation' }, gallery: { title: 'Galerie', categories: { hotel: 'Hôtel', quartos: 'Chambres', restaurante: 'Restaurant', piscina: 'Piscine', baia: 'Baie' } }, contact: { title: 'Contact', sectionTitle: 'Contactez-nous' }, restaurant: { title: 'Restaurant' }, facilities: { title: 'Installations' }, location: { title: 'Emplacement' }, policies: { title: 'Politiques' } },
  de: { common: { back: 'Zurück', success: 'Erfolg', warning: 'Achtung', error: 'Fehler', bookNow: 'Jetzt buchen', viewRooms: 'Zimmer ansehen', viewDetails: 'Details ansehen', requestBooking: 'Buchung anfragen', sendMessage: 'Nachricht senden', bookTable: 'Tisch reservieren', selectLanguage: 'Sprache wählen', searchLanguage: 'Sprache suchen...', openGoogleMaps: 'In Google Maps öffnen', all: 'Alle' }, tabs: { home: 'Start', rooms: 'Zimmer', booking: 'Buchen', gallery: 'Galerie', contact: 'Kontakt' }, home: { starBadge: '★ 4 Sterne', tagline: '4-Sterne-Hotel an der Uferpromenade der Bucht von Inhambane', highlightsTitle: 'Highlights', historyTitle: 'Maritime Geschichte', exploreTitle: 'Hotel erkunden', exploreAbout: 'Über das Hotel', exploreRestaurant: 'Restaurant', exploreFacilities: 'Einrichtungen', exploreLocation: 'Standort', explorePolicies: 'Richtlinien' }, rooms: { title: 'Zimmer', sectionTitle: 'Unterkünfte' }, booking: { title: 'Buchen', sectionTitle: 'Buchungsanfrage', submit: 'Buchungsanfrage senden' }, gallery: { title: 'Galerie', categories: { hotel: 'Hotel', quartos: 'Zimmer', restaurante: 'Restaurant', piscina: 'Pool', baia: 'Bucht' } }, contact: { title: 'Kontakt' }, restaurant: { title: 'Restaurant' }, facilities: { title: 'Einrichtungen' }, location: { title: 'Standort' }, policies: { title: 'Richtlinien' } },
  it: { common: { back: 'Indietro', success: 'Successo', bookNow: 'Prenota ora', selectLanguage: 'Seleziona lingua', all: 'Tutte' }, tabs: { home: 'Home', rooms: 'Camere', booking: 'Prenota', gallery: 'Galleria', contact: 'Contatti' }, home: { starBadge: '★ 4 Stelle', highlightsTitle: 'In evidenza', exploreTitle: 'Esplora l\'Hotel' }, rooms: { title: 'Camere' }, booking: { title: 'Prenota' }, gallery: { title: 'Galleria' }, contact: { title: 'Contatti' }, restaurant: { title: 'Ristorante' }, facilities: { title: 'Servizi' }, location: { title: 'Posizione' }, policies: { title: 'Politiche' } },
  nl: { common: { back: 'Terug', bookNow: 'Nu boeken', selectLanguage: 'Taal kiezen', all: 'Alle' }, tabs: { home: 'Home', rooms: 'Kamers', booking: 'Boeken', gallery: 'Galerij', contact: 'Contact' }, home: { starBadge: '★ 4 Sterren', highlightsTitle: 'Hoogtepunten' }, rooms: { title: 'Kamers' }, booking: { title: 'Boeken' }, gallery: { title: 'Galerij' }, contact: { title: 'Contact' } },
  ru: { common: { back: 'Назад', bookNow: 'Забронировать', selectLanguage: 'Выбрать язык', all: 'Все' }, tabs: { home: 'Главная', rooms: 'Номера', booking: 'Бронь', gallery: 'Галерея', contact: 'Контакты' }, home: { starBadge: '★ 4 Звезды', highlightsTitle: 'Особенности' }, rooms: { title: 'Номера' }, booking: { title: 'Бронирование' }, gallery: { title: 'Галерея' }, contact: { title: 'Контакты' } },
  zh: { common: { back: '返回', bookNow: '立即预订', selectLanguage: '选择语言', all: '全部' }, tabs: { home: '首页', rooms: '客房', booking: '预订', gallery: '画廊', contact: '联系' }, home: { starBadge: '★ 四星级', highlightsTitle: '亮点', tagline: '因汉巴内湾海滨四星级酒店' }, rooms: { title: '客房' }, booking: { title: '预订' }, gallery: { title: '画廊' }, contact: { title: '联系' } },
  ja: { common: { back: '戻る', bookNow: '今すぐ予約', selectLanguage: '言語を選択', all: 'すべて' }, tabs: { home: 'ホーム', rooms: '客室', booking: '予約', gallery: 'ギャラリー', contact: 'お問い合わせ' }, home: { starBadge: '★ 4つ星', highlightsTitle: 'ハイライト' }, rooms: { title: '客室' }, booking: { title: '予約' }, gallery: { title: 'ギャラリー' }, contact: { title: 'お問い合わせ' } },
  ko: { common: { back: '뒤로', bookNow: '지금 예약', selectLanguage: '언어 선택', all: '전체' }, tabs: { home: '홈', rooms: '객실', booking: '예약', gallery: '갤러리', contact: '연락처' }, home: { starBadge: '★ 4성급', highlightsTitle: '하이라이트' }, rooms: { title: '객실' }, booking: { title: '예약' }, gallery: { title: '갤러리' }, contact: { title: '연락처' } },
  ar: { common: { back: 'رجوع', bookNow: 'احجز الآن', selectLanguage: 'اختر اللغة', all: 'الكل' }, tabs: { home: 'الرئيسية', rooms: 'الغرف', booking: 'حجز', gallery: 'المعرض', contact: 'اتصل' }, home: { starBadge: '★ 4 نجوم', highlightsTitle: 'أبرز المعالم' }, rooms: { title: 'الغرف' }, booking: { title: 'حجز' }, gallery: { title: 'المعرض' }, contact: { title: 'اتصل' } },
  hi: { common: { back: 'वापस', bookNow: 'अभी बुक करें', selectLanguage: 'भाषा चुनें', all: 'सभी' }, tabs: { home: 'होम', rooms: 'कमरे', booking: 'बुकिंग', gallery: 'गैलरी', contact: 'संपर्क' }, home: { starBadge: '★ 4 सितारे', highlightsTitle: 'मुख्य आकर्षण' }, rooms: { title: 'कमरे' }, booking: { title: 'बुकिंग' }, gallery: { title: 'गैलरी' }, contact: { title: 'संपर्क' } },
  tr: { common: { back: 'Geri', bookNow: 'Şimdi rezervasyon yap', selectLanguage: 'Dil seçin', all: 'Tümü' }, tabs: { home: 'Ana Sayfa', rooms: 'Odalar', booking: 'Rezervasyon', gallery: 'Galeri', contact: 'İletişim' }, home: { starBadge: '★ 4 Yıldız', highlightsTitle: 'Öne Çıkanlar' }, rooms: { title: 'Odalar' }, booking: { title: 'Rezervasyon' }, gallery: { title: 'Galeri' }, contact: { title: 'İletişim' } },
  pl: { common: { back: 'Wstecz', bookNow: 'Zarezerwuj teraz', selectLanguage: 'Wybierz język', all: 'Wszystkie' }, tabs: { home: 'Start', rooms: 'Pokoje', booking: 'Rezerwacja', gallery: 'Galeria', contact: 'Kontakt' }, home: { starBadge: '★ 4 Gwiazdki', highlightsTitle: 'Atrakcje' }, rooms: { title: 'Pokoje' }, booking: { title: 'Rezerwacja' }, gallery: { title: 'Galeria' }, contact: { title: 'Kontakt' } },
  sv: { common: { back: 'Tillbaka', bookNow: 'Boka nu', selectLanguage: 'Välj språk', all: 'Alla' }, tabs: { home: 'Hem', rooms: 'Rum', booking: 'Boka', gallery: 'Galleri', contact: 'Kontakt' }, home: { starBadge: '★ 4 Stjärnor', highlightsTitle: 'Höjdpunkter' }, rooms: { title: 'Rum' }, booking: { title: 'Boka' }, gallery: { title: 'Galleri' }, contact: { title: 'Kontakt' } },
  no: { common: { back: 'Tilbake', bookNow: 'Bestill nå', selectLanguage: 'Velg språk', all: 'Alle' }, tabs: { home: 'Hjem', rooms: 'Rom', booking: 'Bestill', gallery: 'Galleri', contact: 'Kontakt' }, home: { starBadge: '★ 4 Stjerner', highlightsTitle: 'Høydepunkter' }, rooms: { title: 'Rom' }, booking: { title: 'Bestill' }, gallery: { title: 'Galleri' }, contact: { title: 'Kontakt' } },
  da: { common: { back: 'Tilbage', bookNow: 'Book nu', selectLanguage: 'Vælg sprog', all: 'Alle' }, tabs: { home: 'Hjem', rooms: 'Værelser', booking: 'Book', gallery: 'Galleri', contact: 'Kontakt' }, home: { starBadge: '★ 4 Stjerner', highlightsTitle: 'Højdepunkter' }, rooms: { title: 'Værelser' }, booking: { title: 'Book' }, gallery: { title: 'Galleri' }, contact: { title: 'Kontakt' } },
  fi: { common: { back: 'Takaisin', bookNow: 'Varaa nyt', selectLanguage: 'Valitse kieli', all: 'Kaikki' }, tabs: { home: 'Koti', rooms: 'Huoneet', booking: 'Varaa', gallery: 'Galleria', contact: 'Yhteystiedot' }, home: { starBadge: '★ 4 Tähteä', highlightsTitle: 'Kohokohdat' }, rooms: { title: 'Huoneet' }, booking: { title: 'Varaa' }, gallery: { title: 'Galleria' }, contact: { title: 'Yhteystiedot' } },
  el: { common: { back: 'Πίσω', bookNow: 'Κράτηση τώρα', selectLanguage: 'Επιλογή γλώσσας', all: 'Όλα' }, tabs: { home: 'Αρχική', rooms: 'Δωμάτια', booking: 'Κράτηση', gallery: 'Γκαλερί', contact: 'Επικοινωνία' }, home: { starBadge: '★ 4 Αστέρια', highlightsTitle: 'Αξιοθέατα' }, rooms: { title: 'Δωμάτια' }, booking: { title: 'Κράτηση' }, gallery: { title: 'Γκαλερί' }, contact: { title: 'Επικοινωνία' } },
  cs: { common: { back: 'Zpět', bookNow: 'Rezervovat', selectLanguage: 'Vybrat jazyk', all: 'Vše' }, tabs: { home: 'Domů', rooms: 'Pokoje', booking: 'Rezervace', gallery: 'Galerie', contact: 'Kontakt' }, home: { starBadge: '★ 4 Hvězdičky', highlightsTitle: 'Hlavní body' }, rooms: { title: 'Pokoje' }, booking: { title: 'Rezervace' }, gallery: { title: 'Galerie' }, contact: { title: 'Kontakt' } },
  ro: { common: { back: 'Înapoi', bookNow: 'Rezervați acum', selectLanguage: 'Selectați limba', all: 'Toate' }, tabs: { home: 'Acasă', rooms: 'Camere', booking: 'Rezervare', gallery: 'Galerie', contact: 'Contact' }, home: { starBadge: '★ 4 Stele', highlightsTitle: 'Repere' }, rooms: { title: 'Camere' }, booking: { title: 'Rezervare' }, gallery: { title: 'Galerie' }, contact: { title: 'Contact' } },
  hu: { common: { back: 'Vissza', bookNow: 'Foglalás most', selectLanguage: 'Nyelv választása', all: 'Összes' }, tabs: { home: 'Kezdőlap', rooms: 'Szobák', booking: 'Foglalás', gallery: 'Galéria', contact: 'Kapcsolat' }, home: { starBadge: '★ 4 Csillag', highlightsTitle: 'Kiemelések' }, rooms: { title: 'Szobák' }, booking: { title: 'Foglalás' }, gallery: { title: 'Galéria' }, contact: { title: 'Kapcsolat' } },
  uk: { common: { back: 'Назад', bookNow: 'Забронювати', selectLanguage: 'Обрати мову', all: 'Усі' }, tabs: { home: 'Головна', rooms: 'Номери', booking: 'Бронювання', gallery: 'Галерея', contact: 'Контакти' }, home: { starBadge: '★ 4 Зірки', highlightsTitle: 'Особливості' }, rooms: { title: 'Номери' }, booking: { title: 'Бронювання' }, gallery: { title: 'Галерея' }, contact: { title: 'Контакти' } },
  id: { common: { back: 'Kembali', bookNow: 'Pesan sekarang', selectLanguage: 'Pilih bahasa', all: 'Semua' }, tabs: { home: 'Beranda', rooms: 'Kamar', booking: 'Pesan', gallery: 'Galeri', contact: 'Kontak' }, home: { starBadge: '★ 4 Bintang', highlightsTitle: 'Sorotan' }, rooms: { title: 'Kamar' }, booking: { title: 'Pesan' }, gallery: { title: 'Galeri' }, contact: { title: 'Kontak' } },
  th: { common: { back: 'กลับ', bookNow: 'จองเลย', selectLanguage: 'เลือกภาษา', all: 'ทั้งหมด' }, tabs: { home: 'หน้าแรก', rooms: 'ห้องพัก', booking: 'จอง', gallery: 'แกลเลอรี', contact: 'ติดต่อ' }, home: { starBadge: '★ 4 ดาว', highlightsTitle: 'ไฮไลท์' }, rooms: { title: 'ห้องพัก' }, booking: { title: 'จอง' }, gallery: { title: 'แกลเลอรี' }, contact: { title: 'ติดต่อ' } },
  vi: { common: { back: 'Quay lại', bookNow: 'Đặt ngay', selectLanguage: 'Chọn ngôn ngữ', all: 'Tất cả' }, tabs: { home: 'Trang chủ', rooms: 'Phòng', booking: 'Đặt phòng', gallery: 'Thư viện ảnh', contact: 'Liên hệ' }, home: { starBadge: '★ 4 Sao', highlightsTitle: 'Nổi bật' }, rooms: { title: 'Phòng' }, booking: { title: 'Đặt phòng' }, gallery: { title: 'Thư viện ảnh' }, contact: { title: 'Liên hệ' } },
  he: { common: { back: 'חזרה', bookNow: 'הזמן עכשיו', selectLanguage: 'בחר שפה', all: 'הכל' }, tabs: { home: 'בית', rooms: 'חדרים', booking: 'הזמנה', gallery: 'גלריה', contact: 'צור קשר' }, home: { starBadge: '★ 4 כוכבים', highlightsTitle: 'דגשים' }, rooms: { title: 'חדרים' }, booking: { title: 'הזמנה' }, gallery: { title: 'גלריה' }, contact: { title: 'צור קשר' } },
  ms: { common: { back: 'Kembali', bookNow: 'Tempah sekarang', selectLanguage: 'Pilih bahasa', all: 'Semua' }, tabs: { home: 'Laman Utama', rooms: 'Bilik', booking: 'Tempah', gallery: 'Galeri', contact: 'Hubungi' }, home: { starBadge: '★ 4 Bintang', highlightsTitle: 'Sorotan' }, rooms: { title: 'Bilik' }, booking: { title: 'Tempah' }, gallery: { title: 'Galeri' }, contact: { title: 'Hubungi' } },
  'pt-BR': { common: { back: 'Voltar', bookNow: 'Reservar agora', selectLanguage: 'Selecionar idioma', all: 'Todas' }, tabs: { home: 'Início', rooms: 'Quartos', booking: 'Reservar', gallery: 'Galeria', contact: 'Contatos' }, home: { starBadge: '★ 4 Estrelas', tagline: 'Hotel 4 estrelas na orla da Baía de Inhambane', highlightsTitle: 'Destaques', historyTitle: 'História Marítima', exploreTitle: 'Explore o Hotel', exploreAbout: 'Sobre o Hotel' }, rooms: { title: 'Quartos', sectionTitle: 'Acomodações' }, booking: { title: 'Reservar', sectionTitle: 'Pedido de Reserva', submit: 'Enviar pedido de reserva' }, gallery: { title: 'Galeria' }, contact: { title: 'Contatos', sectionTitle: 'Fale Conosco' }, restaurant: { title: 'Restaurante' }, facilities: { title: 'Instalações' }, location: { title: 'Localização' }, policies: { title: 'Políticas' } },
};

const allCodes = ['pt', 'en', 'es', 'fr', 'de', 'it', 'nl', 'ru', 'zh', 'ja', 'ko', 'ar', 'hi', 'tr', 'pl', 'sv', 'no', 'da', 'fi', 'el', 'cs', 'ro', 'hu', 'uk', 'id', 'th', 'vi', 'he', 'ms', 'pt-BR'];

for (const code of allCodes) {
  let locale;
  if (code === 'pt') {
    locale = pt;
  } else if (code === 'en') {
    locale = translations.en;
  } else {
    const base = deepMerge(JSON.parse(JSON.stringify(translations.en)), langOverrides[code] || {});
    locale = base;
  }
  writeFileSync(join(localesDir, `${code}.json`), JSON.stringify(locale, null, 2), 'utf8');
  console.log(`Generated ${code}.json`);
}

console.log('Done!');
