import { ramayanaShlokas } from './shlokas.js';

export async function getMotivationalQuote() {
  const res = await fetch('https://zenquotes.io/api/random');
  const data = await res.json();

  return { text: data[0].q, author: data[0].a };
}

export const getHindiShlok = () => {
  const idx = Math.floor(Math.random() * ramayanaShlokas.length);
  return ramayanaShlokas[idx];
};
