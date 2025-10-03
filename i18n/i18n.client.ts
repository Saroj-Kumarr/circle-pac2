'use client';
import i18next from 'i18next';
import {initReactI18next} from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './locales/en/common.json';
import kn from './locales/kn/common.json';

if (!i18next.isInitialized) {
  i18next
    .use(initReactI18next)
    .use(LanguageDetector)
    .init({
      resources: { en: {common: en}, kn: {common: kn} },
      fallbackLng: 'en',
      supportedLngs: ['en','kn'],
      defaultNS: 'common',
      interpolation: { escapeValue: false },
      detection: {
        order: ['path','localStorage','cookie','navigator'],
        lookupLocalStorage: 'lng',
        caches: ['localStorage']
      }
    });
}
export default i18next;
