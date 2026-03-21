import { ComponentHandle } from '../types/index.ts';

export function createContentView(html: string): ComponentHandle {
  const container = document.createElement('div');
  container.className = 'content-view';
  container.innerHTML = html;

  return {
    element: container,
    destroy() {
      container.remove();
    },
  };
}
