import users from './locales/en/users.json';
import common from './locales/en/common.json';

export const resources = {
  en: { translation: { users, common } },
  fr: { translation: { users: {}, common: {} } },
} as const;
