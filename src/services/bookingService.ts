import { TFunction } from 'i18next';

import { BookingRequest } from '../types';



export interface BookingResponse {

  success: boolean;

  message: string;

  reference?: string;

}



const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? '';



const generateReference = (): string => {

  const timestamp = Date.now().toString(36).toUpperCase();

  const random = Math.random().toString(36).substring(2, 6).toUpperCase();

  return `CC-${timestamp}-${random}`;

};



const validateBooking = (data: BookingRequest, t: TFunction): string | null => {

  if (!data.fullName.trim()) return t('booking.validation.fullName');

  if (!data.email.trim() || !data.email.includes('@'))

    return t('booking.validation.email');

  if (!data.phone.trim()) return t('booking.validation.phone');

  if (!data.checkIn.trim()) return t('booking.validation.checkIn');

  if (!data.checkOut.trim()) return t('booking.validation.checkOut');

  if (data.guests < 1) return t('booking.validation.guests');

  if (!data.roomType.trim()) return t('booking.validation.roomType');

  return null;

};



export const submitBooking = async (

  data: BookingRequest,

  t: TFunction,

): Promise<BookingResponse> => {

  const validationError = validateBooking(data, t);

  if (validationError) {

    return { success: false, message: validationError };

  }



  const reference = generateReference();



  console.log('[BookingService] Pedido de reserva:', {

    reference,

    ...data,

  });



  await new Promise((resolve) => setTimeout(resolve, 800));



  return {

    success: true,

    message: t('booking.successMessage'),

    reference,

  };

};



export { API_BASE_URL };

