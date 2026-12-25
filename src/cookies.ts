import site from './data/site.json';

// Only Google Analytics uses cookies, so the question shows only when it is connected
// (or in a preview build).
export const asksForCookies = Boolean(site.googleAnalytics) || import.meta.env.PUBLIC_PREVIEW === '1';
