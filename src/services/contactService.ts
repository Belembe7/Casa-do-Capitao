import { TFunction } from 'i18next';

import { ContactRequest } from '../types';



export interface ContactResponse {

  success: boolean;

  message: string;

}



const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? '';



const validateContact = (data: ContactRequest, t: TFunction): string | null => {

  if (!data.name.trim()) return t('contact.validation.name');

  if (!data.email.trim() || !data.email.includes('@'))

    return t('contact.validation.email');

  if (!data.subject.trim()) return t('contact.validation.subject');

  if (!data.message.trim()) return t('contact.validation.message');

  return null;

};



export const submitContact = async (

  data: ContactRequest,

  t: TFunction,

): Promise<ContactResponse> => {

  const validationError = validateContact(data, t);

  if (validationError) {

    return { success: false, message: validationError };

  }



  console.log('[ContactService] Mensagem de contacto:', data);



  await new Promise((resolve) => setTimeout(resolve, 600));



  return {

    success: true,

    message: t('contact.successMessage'),

  };

};



export { API_BASE_URL };

