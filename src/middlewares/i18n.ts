// src/middlewares/i18n.ts
import i18next from 'i18next';
import Backend from 'i18next-fs-backend';
import { handle, LanguageDetector } from 'i18next-http-middleware';
import path from 'path';

const namespaces = ['users', 'common'];

i18next
  .use(Backend)
  .use(LanguageDetector)
  .init({
    fallbackLng: 'en',
    ns: namespaces,
    defaultNS: 'users',
    preload: ['en', 'fr'], // preload all supported languages
    backend: {
      loadPath: path.join(import.meta.dirname, '../locales/{{lng}}/{{ns}}.json'),
    },
    detection: { order: ['querystring', 'cookie', 'header'], caches: ['cookie'] },
    interpolation: { escapeValue: false },
    keySeparator: '.',
    nsSeparator: ':',
  });

export default handle(i18next);
