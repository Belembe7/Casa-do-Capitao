# Hotel Casa do Capitão

App mobile-first para o **Hotel Casa do Capitão** — hotel 4 estrelas na marginal da Baía de Inhambane, Moçambique.

## Expo Go no telemóvel

Este projeto usa **Expo SDK 55**, compatível com o Expo Go atual da Play Store / App Store.

Se aparecer erro de incompatibilidade:

1. **Atualize o Expo Go** na loja de apps (Play Store / App Store)
2. **Pare o servidor** (Ctrl+C) e reinicie: `npm start`
3. **Telemóvel e PC na mesma rede Wi‑Fi** ao fazer scan do QR code
4. Se a rede bloquear, use túnel: `npx expo start --tunnel`
5. Alternativa imediata no PC: **`npm run web`**

> O projeto foi criado originalmente com SDK 56, que ainda não funciona bem com o Expo Go da loja. Foi ajustado para SDK 55.

## Funcionalidades

- Navegação por bottom tabs: Início, Quartos, Reservar, Galeria, Contactos
- Telas secundárias: Sobre, Detalhes do Quarto, Restaurante, Localização, Facilidades, Políticas
- Dados locais (sem base de dados)
- Formulários de reserva e contacto com serviços preparados para backend Python
- Layout responsivo mobile-first com suporte web

## Estrutura

```
src/
 ├── components/     # AppButton, Header, RoomCard, etc.
 ├── screens/        # Todas as telas da app
 ├── navigation/     # Tab + Stack navigators
 ├── data/           # rooms.ts, gallery.ts, features.ts
 ├── services/       # bookingService.ts, contactService.ts
 ├── theme/          # colors, spacing, typography
 ├── types/          # TypeScript interfaces
 └── assets/         # Imagens locais (futuro)
```

## Como executar

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm start

# Plataformas específicas
npm run android
npm run ios
npm run web
```

## Integração com backend

Defina a variável de ambiente `EXPO_PUBLIC_API_URL` para ligar aos serviços Python. Os ficheiros `bookingService.ts` e `contactService.ts` já incluem a estrutura preparada para `POST /api/bookings` e `POST /api/contact`.

## Identidade visual

| Cor | Hex |
|-----|-----|
| Verde escuro | `#0E5A3C` |
| Verde secundário | `#2E7D5A` |
| Terracota | `#C95A2D` |
| Laranja claro | `#E58A4A` |

## Notas

- As imagens usam URLs externas (Unsplash) como placeholders. Substitua por fotos reais do hotel em `src/data/` ou `src/assets/`.
- Contactos e coordenadas baseiam-se em informação pública do hotel — confirme antes de produção.
