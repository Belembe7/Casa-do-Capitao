import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import * as Localization from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { DEFAULT_LANGUAGE, LANGUAGES } from './languages';

import pt from './locales/pt.json';
import en from './locales/en.json';
import es from './locales/es.json';
import fr from './locales/fr.json';
import de from './locales/de.json';
import it from './locales/it.json';
import nl from './locales/nl.json';
import ru from './locales/ru.json';
import zh from './locales/zh.json';
import ja from './locales/ja.json';
import ko from './locales/ko.json';
import ar from './locales/ar.json';
import hi from './locales/hi.json';
import tr from './locales/tr.json';
import pl from './locales/pl.json';
import sv from './locales/sv.json';
import no from './locales/no.json';
import da from './locales/da.json';
import fi from './locales/fi.json';
import el from './locales/el.json';
import cs from './locales/cs.json';
import ro from './locales/ro.json';
import hu from './locales/hu.json';
import uk from './locales/uk.json';
import id from './locales/id.json';
import th from './locales/th.json';
import vi from './locales/vi.json';
import he from './locales/he.json';
import ms from './locales/ms.json';
import ptBR from './locales/pt-BR.json';

const STORAGE_KEY = '@casa_capitao_language';
const WEB_STORAGE_KEY = 'casa_capitao_language';

const resources = {
  pt: { translation: pt },
  en: { translation: en },
  es: { translation: es },
  fr: { translation: fr },
  de: { translation: de },
  it: { translation: it },
  nl: { translation: nl },
  ru: { translation: ru },
  zh: { translation: zh },
  ja: { translation: ja },
  ko: { translation: ko },
  ar: { translation: ar },
  hi: { translation: hi },
  tr: { translation: tr },
  pl: { translation: pl },
  sv: { translation: sv },
  no: { translation: no },
  da: { translation: da },
  fi: { translation: fi },
  el: { translation: el },
  cs: { translation: cs },
  ro: { translation: ro },
  hu: { translation: hu },
  uk: { translation: uk },
  id: { translation: id },
  th: { translation: th },
  vi: { translation: vi },
  he: { translation: he },
  ms: { translation: ms },
  'pt-BR': { translation: ptBR },
};

const supportedCodes = LANGUAGES.map((l) => l.code);

const resolveDeviceLanguage = (): string => {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    const detected = window.localStorage.getItem(WEB_STORAGE_KEY);
    if (detected && supportedCodes.includes(detected)) return detected;
  }

  const deviceLocales = Localization.getLocales();
  for (const locale of deviceLocales) {
    const tag = locale.languageTag ?? '';
    if (supportedCodes.includes(tag)) return tag;
    const lang = locale.languageCode ?? '';
    if (lang === 'pt' && locale.regionCode === 'BR') return 'pt-BR';
    if (supportedCodes.includes(lang)) return lang;
  }
  return DEFAULT_LANGUAGE;
};

const initI18n = async () => {
  let savedLanguage: string | null = null;
  try {
    savedLanguage = await AsyncStorage.getItem(STORAGE_KEY);
  } catch {
    savedLanguage = null;
  }

  const language =
    savedLanguage && supportedCodes.includes(savedLanguage)
      ? savedLanguage
      : resolveDeviceLanguage();

  if (Platform.OS === 'web') {
    i18n.use(LanguageDetector);
  }

  await i18n.use(initReactI18next).init({
    resources,
    lng: language,
    fallbackLng: DEFAULT_LANGUAGE,
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: WEB_STORAGE_KEY,
      caches: ['localStorage'],
    },
    interpolation: { escapeValue: false },
    compatibilityJSON: 'v4',
  });
};

export const changeLanguage = async (code: string) => {
  if (!supportedCodes.includes(code)) return;
  await i18n.changeLanguage(code);
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    window.localStorage.setItem(WEB_STORAGE_KEY, code);
  }
  try {
    await AsyncStorage.setItem(STORAGE_KEY, code);
  } catch {
    // storage unavailable
  }
};

export { initI18n, STORAGE_KEY };
export default i18n;
