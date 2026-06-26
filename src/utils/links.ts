import * as Linking from 'expo-linking';
import { hotelInfo } from '../data/features';

export const openGoogleMaps = (): void => {
  const { latitude, longitude } = hotelInfo.coordinates;
  const label = encodeURIComponent(hotelInfo.name);
  const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}&query_place_id=${label}`;
  Linking.openURL(url);
};

export const openWhatsApp = (message?: string): void => {
  const phone = hotelInfo.whatsapp.replace(/\D/g, '');
  const text = message ? encodeURIComponent(message) : '';
  Linking.openURL(`https://wa.me/${phone}${text ? `?text=${text}` : ''}`);
};

export const openPhone = (): void => {
  Linking.openURL(`tel:${hotelInfo.phone.replace(/\s/g, '')}`);
};

export const openEmail = (subject?: string): void => {
  const params = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  Linking.openURL(`mailto:${hotelInfo.email}${params}`);
};
