import { browser } from '$app/env';
import { getInitialLocale, loadTranslations } from '#lib/translations/index.js';

export const prerender = true;
export const ssr = false;

export const load = async ({ url }: { url: URL }) => {
  const init = browser ? getInitialLocale() : 'en';
  await loadTranslations(init, url.pathname);
  return {};
};
