import 'i18next';
import users from '../locales/en/users.json';
import common from '../locales/en/common.json';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'users';
    fallbackLng: 'en';
    ns: ['users', 'common'];
    resources: { users: typeof users; common: typeof common };
  }
}
