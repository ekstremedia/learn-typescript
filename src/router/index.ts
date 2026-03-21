import { Route } from '../types/index.ts';

export type RouteChangeCallback = (route: Route) => void;

export function parseHash(hash: string): Route {
  const cleaned = hash.replace(/^#\/?/, '');
  if (!cleaned) return { chapterId: null, pageId: null };

  const parts = cleaned.split('/');
  return {
    chapterId: parts[0] || null,
    pageId: parts[1] || null,
  };
}

export function navigate(chapterId: string, pageId: string): void {
  window.location.hash = `#/${chapterId}/${pageId}`;
}

export function createRouter(onChange: RouteChangeCallback): () => void {
  const handler = () => onChange(parseHash(window.location.hash));

  window.addEventListener('hashchange', handler);
  handler();

  return () => window.removeEventListener('hashchange', handler);
}
